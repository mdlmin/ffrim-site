import { useState } from "react";
import { toast } from "sonner";
import { Pencil, Trash2, Plus } from "lucide-react";
import { Input } from "../ui/input";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";
import { api, formatApiError } from "../../lib/api";
import { Field, LocalizedFields, ImageField } from "./Fields";

const EMPTY = { title: {}, excerpt: {}, body: {}, category: {}, image: "", date: new Date().toISOString().slice(0, 10), featured: true };

export const NewsAdmin = ({ items, reload }) => {
  const [form, setForm] = useState(null);
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  const save = async () => {
    try {
      if (form.id) await api.put(`/news/${form.id}`, form);
      else await api.post("/news", form);
      toast.success("Actualité enregistrée");
      setForm(null);
      reload();
    } catch (e) { toast.error(formatApiError(e)); }
  };
  const remove = async (n) => {
    if (!window.confirm(`Supprimer « ${n.title?.fr} » ?`)) return;
    try { await api.delete(`/news/${n.id}`); toast.success("Supprimée"); reload(); } catch (e) { toast.error(formatApiError(e)); }
  };

  return (
    <div data-testid="admin-news">
      <button onClick={() => setForm(EMPTY)} data-testid="admin-news-add" className="mb-6 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-2.5 text-sm font-bold text-[var(--ink)]"><Plus className="h-4 w-4" />Nouvelle actualité</button>
      <div className="divide-y divide-white/10 border border-white/10">
        {items.map((n, k) => (
          <div key={n.id} className="flex items-center gap-4 p-4" data-testid={`admin-news-row-${k}`}>
            <img src={n.image} alt="" className="h-12 w-20 shrink-0 object-cover" />
            <div className="min-w-0 flex-1">
              <div className="truncate font-semibold">{n.title?.fr}</div>
              <div className="text-xs text-[var(--mist)]">{n.date}{n.featured ? " · À la une" : ""}</div>
            </div>
            <button onClick={() => setForm(n)} data-testid={`admin-news-edit-${k}`} className="p-2 text-white/80 hover:text-[var(--gold)]"><Pencil className="h-4 w-4" /></button>
            <button onClick={() => remove(n)} data-testid={`admin-news-delete-${k}`} className="p-2 text-white/80 hover:text-red-400"><Trash2 className="h-4 w-4" /></button>
          </div>
        ))}
      </div>
      <Dialog open={!!form} onOpenChange={(o) => !o && setForm(null)}>
        <DialogContent data-lenis-prevent className="max-h-[90vh] max-w-2xl overflow-y-auto border-white/10 bg-[var(--ink-2)]" data-testid="admin-news-dialog">
          <DialogTitle className="font-display text-2xl font-black">{form?.id ? "Modifier" : "Nouvelle"} actualité</DialogTitle>
          {form && (
            <div className="space-y-5">
              <LocalizedFields label="Titre" value={form.title} onChange={set("title")} testid="news-title" />
              <LocalizedFields label="Catégorie" value={form.category} onChange={set("category")} testid="news-category" />
              <LocalizedFields label="Résumé" value={form.excerpt} onChange={set("excerpt")} multiline testid="news-excerpt" />
              <LocalizedFields label="Texte complet" value={form.body} onChange={set("body")} multiline testid="news-body" />
              <ImageField label="Image" value={form.image} onChange={set("image")} testid="news-image" />
              <div className="grid grid-cols-2 gap-4">
                <Field label="Date"><Input type="date" value={form.date} onChange={(e) => set("date")(e.target.value)} data-testid="news-date" className="bg-[var(--ink)]" /></Field>
                <Field label="À la une (slider)"><Switch checked={form.featured} onCheckedChange={set("featured")} data-testid="news-featured" /></Field>
              </div>
              <button onClick={save} disabled={!form.title?.fr} data-testid="news-save" className="w-full rounded-full bg-[var(--gold)] py-3 text-sm font-bold uppercase text-[var(--ink)] disabled:opacity-50">Enregistrer</button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};
