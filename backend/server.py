from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import asyncio
import os
import logging
from contextlib import suppress
from datetime import datetime, timezone, timedelta
from typing import Annotated, Optional

import bcrypt
import jwt
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Request, Response, Depends, Query
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict, BeforeValidator, AliasChoices
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware

from seed import NEWS, MATCHES, STANDINGS, PRESIDENT

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]
logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')

INDEXES: dict[str, list[IndexModel]] = {
    "users": [IndexModel([("email", ASCENDING)], name="email", unique=True)],
    "login_attempts": [IndexModel([("identifier", ASCENDING)], name="identifier")],
    "news": [IndexModel([("date", DESCENDING)], name="date_desc")],
    "matches": [IndexModel([("status", ASCENDING), ("date", DESCENDING)], name="status_date")],
    "standings": [IndexModel([("key", ASCENDING)], name="key", unique=True)],
    "settings": [IndexModel([("key", ASCENDING)], name="key", unique=True)],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logger.error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


# ---------- Models ----------
PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    id: Optional[PyObjectId] = Field(default=None, validation_alias=AliasChoices("_id", "id"))

    @classmethod
    def from_mongo(cls, doc: dict):
        return cls.model_validate(doc)

    def to_mongo(self) -> dict:
        return self.model_dump(exclude={"id"})


class Localized(BaseModel):
    fr: str = ""
    ar: str = ""
    en: str = ""


class NewsIn(BaseModel):
    title: Localized
    excerpt: Localized = Localized()
    body: Localized = Localized()
    category: Localized = Localized()
    image: str = ""
    date: str
    featured: bool = False


class News(BaseDocument, NewsIn):
    pass


class MatchIn(BaseModel):
    home: str
    away: str
    home_logo: str = ""
    away_logo: str = ""
    home_score: Optional[int] = None
    away_score: Optional[int] = None
    date: str
    time: str = ""
    competition: str = ""
    venue: str = ""
    status: str = "upcoming"


class Match(BaseDocument, MatchIn):
    pass


class PresidentIn(BaseModel):
    name: Localized
    role: Localized
    message: Localized
    photo: str = ""


# ---------- Auth ----------
JWT_ALGORITHM = "HS256"


def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def create_access_token(user_id: str, email: str) -> str:
    payload = {"sub": user_id, "email": email, "exp": datetime.now(timezone.utc) + timedelta(hours=12), "type": "access"}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    auth = request.headers.get("Authorization", "")
    if auth.startswith("Bearer "):
        token = auth[7:]
    if not token:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    if payload.get("type") != "access":
        raise HTTPException(401, "Invalid token type")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])}, {"password_hash": 0})
    if not user or user.get("role") != "admin":
        raise HTTPException(401, "User not found")
    return {"id": str(user["_id"]), "email": user["email"], "name": user.get("name", ""), "role": user["role"]}


class LoginIn(BaseModel):
    email: str
    password: str


app = FastAPI()
api = APIRouter(prefix="/api")


@api.get("/")
async def root():
    return {"message": "FFRIM API"}


@api.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response):
    email = body.email.strip().lower()
    ident = f"{request.client.host if request.client else 'x'}:{email}"
    att = await db.login_attempts.find_one({"identifier": ident})
    now = datetime.now(timezone.utc)
    if att and att.get("count", 0) >= 5 and att.get("locked_until") and att["locked_until"].replace(tzinfo=timezone.utc) > now:
        raise HTTPException(429, "Trop de tentatives. Réessayez dans 15 minutes.")
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        count = (att.get("count", 0) if att else 0) + 1
        upd = {"count": count}
        if count >= 5:
            upd["locked_until"] = now + timedelta(minutes=15)
        await db.login_attempts.update_one({"identifier": ident}, {"$set": upd}, upsert=True)
        raise HTTPException(401, "Email ou mot de passe incorrect")
    await db.login_attempts.delete_many({"identifier": ident})
    token = create_access_token(str(user["_id"]), email)
    response.set_cookie("access_token", token, httponly=True, secure=True, samesite="none", max_age=43200, path="/")
    return {"token": token, "user": {"id": str(user["_id"]), "email": email, "name": user.get("name", ""), "role": user["role"]}}


@api.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    return {"ok": True}


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return user


# ---------- News ----------
def oid(id_: str) -> ObjectId:
    if not ObjectId.is_valid(id_):
        raise HTTPException(404, "Not found")
    return ObjectId(id_)


@api.get("/news", response_model=list[News])
async def list_news(limit: int = Query(30, ge=1, le=100)):
    docs = await db.news.find().sort("date", -1).limit(limit).to_list(limit)
    return [News.from_mongo(d) for d in docs]


@api.get("/news/{news_id}", response_model=News)
async def get_news(news_id: str):
    doc = await db.news.find_one({"_id": oid(news_id)})
    if not doc:
        raise HTTPException(404, "Not found")
    return News.from_mongo(doc)


@api.post("/news", response_model=News)
async def create_news(body: NewsIn, _: dict = Depends(get_current_user)):
    n = News(**body.model_dump())
    res = await db.news.insert_one(n.to_mongo())
    n.id = str(res.inserted_id)
    return n


@api.put("/news/{news_id}", response_model=News)
async def update_news(news_id: str, body: NewsIn, _: dict = Depends(get_current_user)):
    res = await db.news.update_one({"_id": oid(news_id)}, {"$set": body.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(404, "Not found")
    return News.from_mongo(await db.news.find_one({"_id": oid(news_id)}))


@api.delete("/news/{news_id}")
async def delete_news(news_id: str, _: dict = Depends(get_current_user)):
    await db.news.delete_one({"_id": oid(news_id)})
    return {"ok": True}


# ---------- Matches ----------
@api.get("/matches", response_model=list[Match])
async def list_matches(status: Optional[str] = None):
    q = {"status": status} if status else {}
    sort = 1 if status == "upcoming" else -1
    docs = await db.matches.find(q).sort("date", sort).to_list(200)
    return [Match.from_mongo(d) for d in docs]


@api.post("/matches", response_model=Match)
async def create_match(body: MatchIn, _: dict = Depends(get_current_user)):
    m = Match(**body.model_dump())
    res = await db.matches.insert_one(m.to_mongo())
    m.id = str(res.inserted_id)
    return m


@api.put("/matches/{match_id}", response_model=Match)
async def update_match(match_id: str, body: MatchIn, _: dict = Depends(get_current_user)):
    res = await db.matches.update_one({"_id": oid(match_id)}, {"$set": body.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(404, "Not found")
    return Match.from_mongo(await db.matches.find_one({"_id": oid(match_id)}))


@api.delete("/matches/{match_id}")
async def delete_match(match_id: str, _: dict = Depends(get_current_user)):
    await db.matches.delete_one({"_id": oid(match_id)})
    return {"ok": True}


# ---------- Standings & President ----------
@api.get("/standings")
async def get_standings():
    return await db.standings.find({}, {"_id": 0}).sort("order", 1).to_list(20)


@api.get("/president")
async def get_president():
    doc = await db.settings.find_one({"key": "president"}, {"_id": 0, "key": 0})
    return doc or {}


@api.put("/president")
async def update_president(body: PresidentIn, _: dict = Depends(get_current_user)):
    await db.settings.update_one({"key": "president"}, {"$set": body.model_dump()}, upsert=True)
    return body.model_dump()


app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


async def seed():
    email = os.environ["ADMIN_EMAIL"].lower()
    if not await db.users.find_one({"email": email}):
        await db.users.insert_one({"email": email, "password_hash": hash_password(os.environ["ADMIN_PASSWORD"]),
                                   "name": "Admin FFRIM", "role": "admin", "created_at": datetime.now(timezone.utc)})
    if await db.news.count_documents({}) == 0:
        await db.news.insert_many([NewsIn(**n).model_dump() for n in NEWS])
    if await db.matches.count_documents({}) == 0:
        await db.matches.insert_many([MatchIn(**m).model_dump() for m in MATCHES])
    if await db.standings.count_documents({}) == 0:
        await db.standings.insert_many([dict(s) for s in STANDINGS])
    if not await db.settings.find_one({"key": "president"}):
        await db.settings.insert_one({"key": "president", **PresidentIn(**PRESIDENT).model_dump()})


@app.on_event("startup")
async def startup():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed()


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
