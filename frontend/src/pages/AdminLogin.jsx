import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { api, formatApiError } from "../lib/api";
import { Crest } from "../components/Brand";
import { Input } from "../components/ui/input";

export default function AdminLogin() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", { email, password });
      localStorage.setItem("ffrim_token", data.token);
      nav("/admin");
    } catch (err) {
      setError(formatApiError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="grid min-h-[80vh] place-items-center px-5 py-16" data-testid="admin-login-page">
      <form onSubmit={submit} className="w-full max-w-sm border border-white/10 bg-[var(--ink-2)] p-8" dir="ltr">
        <Crest className="h-16 w-auto" />
        <h1 className="mt-6 font-display text-3xl font-black uppercase">Espace admin</h1>
        <p className="mt-1 text-sm text-[var(--mist)]">Réservé à l'équipe FFRIM.</p>
        <label className="mt-8 block text-xs uppercase tracking-widest text-[var(--mist)]">Email</label>
        <Input data-testid="admin-login-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 bg-[var(--ink)]" />
        <label className="mt-5 block text-xs uppercase tracking-widest text-[var(--mist)]">Mot de passe</label>
        <Input data-testid="admin-login-password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 bg-[var(--ink)]" />
        {error && <p className="mt-4 text-sm text-red-400" data-testid="admin-login-error">{error}</p>}
        <button disabled={loading} data-testid="admin-login-submit" className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--gold)] py-3 text-sm font-bold uppercase text-[var(--ink)] transition-opacity disabled:opacity-60">
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}Se connecter
        </button>
      </form>
    </main>
  );
}
