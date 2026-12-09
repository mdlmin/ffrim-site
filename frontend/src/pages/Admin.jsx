import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, ExternalLink } from "lucide-react";
import { api, asList } from "../lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { NewsAdmin } from "../components/admin/NewsAdmin";
import { MatchesAdmin } from "../components/admin/MatchesAdmin";
import { PresidentAdmin } from "../components/admin/PresidentAdmin";

export default function Admin() {
  const nav = useNavigate();
  const [user, setUser] = useState(null);
  const [news, setNews] = useState([]);
  const [matches, setMatches] = useState([]);
  const [president, setPresident] = useState(null);

  const load = useCallback(() => {
    api.get("/news?limit=100").then((r) => setNews(asList(r))).catch(() => {});
    api.get("/matches").then((r) => setMatches(asList(r))).catch(() => {});
    api.get("/president").then((r) => setPresident(r?.data ?? {})).catch(() => {});
  }, []);

  useEffect(() => {
    api.get("/auth/me").then((r) => { setUser(r.data); load(); }).catch(() => nav("/admin/login"));
  }, [nav, load]);

  const logout = async () => {
    await api.post("/auth/logout").catch(() => {});
    localStorage.removeItem("ffrim_token");
    nav("/admin/login");
  };

  if (!user) return <main className="min-h-[60vh]" />;
  return (
    <main className="mx-auto max-w-[1100px] px-5 py-12 md:px-6" dir="ltr" data-testid="admin-page">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-[var(--gold)]">Console FFRIM</div>
          <h1 className="font-display text-4xl font-black uppercase">Administration</h1>
          <div className="text-sm text-[var(--mist)]" data-testid="admin-user-email">{user.email}</div>
        </div>
        <div className="flex gap-3">
          <Link to="/" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm"><ExternalLink className="h-4 w-4" />Voir le site</Link>
          <button onClick={logout} data-testid="admin-logout" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm hover:border-red-400"><LogOut className="h-4 w-4" />Déconnexion</button>
        </div>
      </div>
      <Tabs defaultValue="news">
        <TabsList className="mb-8 bg-white/5">
          <TabsTrigger value="news" data-testid="admin-tab-news">Actualités</TabsTrigger>
          <TabsTrigger value="matches" data-testid="admin-tab-matches">Matchs & résultats</TabsTrigger>
          <TabsTrigger value="president" data-testid="admin-tab-president">Mot du Président</TabsTrigger>
        </TabsList>
        <TabsContent value="news"><NewsAdmin items={news} reload={load} /></TabsContent>
        <TabsContent value="matches"><MatchesAdmin items={matches} reload={load} /></TabsContent>
        <TabsContent value="president"><PresidentAdmin data={president} /></TabsContent>
      </Tabs>
    </main>
  );
}
