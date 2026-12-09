import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Input } from "../ui/input";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { api, formatApiError } from "../../lib/api";
import { Field } from "./Fields";
import { imagePath } from "../../lib/assetPath";

const EMPTY = { home: "Mauritanie", away: "", home_logo: imagePath("t-mau.png"), away_logo: "", home_score: null, away_score: null, date: new Date().toISOString().slice(0, 10), time: "", competition: "", venue: "", status: "upcoming" };
const num = (v) => (v === "" || v == null ? null : Number(v));

export const MatchesAdmin = ({ items, reload }) => {
  const [form, setForm] = useState(null);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = async () => {
    const body = { ...form, home_score: num(form.home_score), away_score: num(form.away_score) };
    try {
      if (form.id) await api.put(`/matches/${form.id}`, body);
      else await api.post("/matches", body);
      toast.success("Match enregistré");
      setForm(null);
      reload();
    } catch (e) { toast.error(formatApiError(e)); }
  };
  const remove = async (m) => {
    if (!window.confirm(`Supprimer ${m.home} - ${m.away} ?`)) return;
    try { await api.delete(`/matches/${m.id}`); toast.success("Supprimé"); reload(); } catch (e) { toast.error(formatApiError(e)); }
  };
  const txt = (k, label) => <Field label={label}><Input value={form[k] ?? ""} onChange={set(k)} data-testid={`match-${k}`} className="bg-[var(--ink)]" /></Field>;

  return (
    <div data-testid="admin-matches">
      <button onClick={() => setForm(EMPTY)} data-testid="admin-match-add" className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-bold text-[var(--ink)]"><Plus className="h-4 w-4" />Nouveau match</button>
      <div className="divide-y divide-white/10 border border-white/10">
        {items.map((m, k) => (
          <div key={m.id} className="flex items-center gap-4 p-4" data-testid={`admin-match-row-${k}`}>
            <span className={`rounded px-2 py-0.5 text-[11px] ${m.status === "finished" ? "bg-[var(--green)]" : "bg-white/10"}`}>{m.status === "finished" ? "Terminé" : "À venir"}</span>
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">{m.home} {m.status === "finished" ? `${m.home_score ?? "-"} - ${m.away_score ?? "-"}` : "vs"} {m.away}</div>
              <div className="text-xs text-[var(--mist)]">{m.date} · {m.competition}</div>
            </div>
            <button onClick={() => setForm(m)} data-testid={`admin-match-edit-${k}`} className="p-2 text-white/80 hover:text-[var(--gold)]"><Pencil className="h-4 w-4" /></button>
            <button onClick={() => remove(m)} data-testid={`admin-match-delete-${k}`} className="p-2 text-white/80 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
      <Dialog open={!!form} onOpenChange={(o) => !o && setForm(null)}>
        <DialogContent data-lenis-prevent className="max-h-[90vh] max-w-2xl overflow-y-auto border-white/10 bg-[var(--ink-2)]" data-testid="admin-match-dialog">
          <DialogTitle className="font-display text-2xl font-black">{form?.id ? "Modifier" : "Nouveau"} match</DialogTitle>
          {form && (
            <div className="grid gap-4 sm:grid-cols-2">
              {txt("home", "Équipe domicile")}{txt("away", "Équipe extérieur")}
              {txt("home_logo", "Logo domicile (URL)")}{txt("away_logo", "Logo extérieur (URL)")}
              {txt("competition", "Compétition")}{txt("venue", "Stade")}
              <Field label="Date"><Input type="date" value={form.date} onChange={set("date")} data-testid="match-date" className="bg-[var(--ink)]" /></Field>
              {txt("time", "Heure (ex. 20:00)")}
              <Field label="Statut">
                <select value={form.status} onChange={set("status")} data-testid="match-status" className="h-9 w-full rounded-md border border-input bg-[var(--ink)] px-3 text-sm">
                  <option value="upcoming">À venir</option>
                  <option value="finished">Terminé (résultat)</option>
                </select>
              </Field>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Score dom."><Input type="number" min="0" value={form.home_score ?? ""} onChange={set("home_score")} data-testid="match-home-score" className="bg-[var(--ink)]" /></Field>
                <Field label="Score ext."><Input type="number" min="0" value={form.away_score ?? ""} onChange={set("away_score")} data-testid="match-away-score" className="bg-[var(--ink)]" /></Field>
              </div>
              <button onClick={save} disabled={!form.home || !form.away} data-testid="match-save" className="rounded-full bg-[var(--gold)] py-3 text-sm font-bold uppercase text-[var(--ink)] disabled:opacity-50 sm:col-span-2">Enregistrer</button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
