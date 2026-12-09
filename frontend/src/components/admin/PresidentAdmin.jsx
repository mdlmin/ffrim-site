import { useEffect, useState } from "react";
import { toast } from "sonner";
import { api, formatApiError } from "../../lib/api";
import { LocalizedFields, ImageField } from "./Fields";

export const PresidentAdmin = ({ data }) => {
  const [form, setForm] = useState(null);
  useEffect(() => { setForm(data); }, [data]);
  if (!form) return null;
  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));
  const save = async () => {
    try { await api.put("/president", form); toast.success("Mot du Président enregistré"); } catch (e) { toast.error(formatApiError(e)); }
  };
  return (
    <div className="max-w-2xl space-y-5" data-testid="admin-president">
      <ImageField label="Photo du Président" value={form.photo} onChange={set("photo")} testid="president-photo" />
      <LocalizedFields label="Nom" value={form.name} onChange={set("name")} testid="president-name" />
      <LocalizedFields label="Fonction" value={form.role} onChange={set("role")} testid="president-role" />
      <LocalizedFields label="Message" value={form.message} onChange={set("message")} multiline testid="president-message" />
      <button onClick={save} data-testid="president-save" className="rounded-full bg-[var(--gold)] px-8 py-3 text-sm font-bold uppercase text-[var(--ink)]">Enregistrer</button>
    </div>
  );
};
