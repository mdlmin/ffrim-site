# Site FFRIM — code complet

## Contenu
- `frontend/` : le site (React, Tailwind, framer-motion, lenis). Images dans `frontend/public/img`.
- `backend/` : l'API (FastAPI + MongoDB). `seed.py` contient toutes les actualités, matchs, classements et le mot du Président (FR/AR/EN) ; ils sont chargés automatiquement au premier démarrage si la base est vide.
- `donnees/` : export JSON de la base actuelle (news, matches, standings, settings).
- `assets-externes/` : photo du Président et logo de la Gendrim (utilisés via URL dans `seed.py`). Pour les héberger vous-même, copiez-les dans `frontend/public/img/` et remplacez les URL dans `backend/seed.py` par `/img/photo-president.jpg` et `/img/logo-gendrim.jpg`.

## Prérequis
- Node.js 18+ et Yarn, Python 3.11+, MongoDB.

## Lancer en local
1. Backend :
   ```
   cd backend
   cp .env.example .env        (puis modifiez les valeurs)
   pip install -r requirements.txt
   uvicorn server:app --host 0.0.0.0 --port 8001 --reload
   ```
2. Frontend :
   ```
   cd frontend
   cp .env.example .env
   yarn install
   yarn start
   ```
3. Ouvrez http://localhost:3000 — l'admin est sur /admin/login (email et mot de passe de `backend/.env`).

## Importer les données exportées (optionnel)
```
mongoimport --db ffrim --collection news --jsonArray --file donnees/news.json
mongoimport --db ffrim --collection matches --jsonArray --file donnees/matches.json
mongoimport --db ffrim --collection standings --jsonArray --file donnees/standings.json
mongoimport --db ffrim --collection settings --jsonArray --file donnees/settings.json
```
