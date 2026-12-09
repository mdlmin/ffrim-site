import { useState } from "react";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { fileToDataUrl } from "../../lib/api";

export const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-1.5 block text-xs uppercase tracking-widest text-[var(--mist)]">{label}</span>
    {children}
  </label>
);

const LANGS = [["fr", "Français"], ["ar", "العربية"], ["en", "English"]];

export const LocalizedFields = ({ label, value, onChange, multiline = false, testid }) => {
  const [l, setL] = useState("fr");
  const C = multiline ? Textarea : Input;
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-[var(--mist)]">{label}</span>
        <div className="flex gap-1">
          {LANGS.map(([k, n]) => (
            <button type="button" key={k} onClick={() => setL(k)} data-testid={`${testid}-lang-${k}`}
              className={`rounded px-2 py-0.5 text-[11px] ${l === k ? "bg-[var(--gold)] text-[var(--ink)]" : "text-white/70"}`}>{n}</button>
          ))}
        </div>
      </div>
      <C data-testid={`${testid}-${l}`} dir={l === "ar" ? "rtl" : "ltr"} rows={multiline ? 6 : undefined}
        value={value?.[l] || ""} onChange={(e) => onChange({ ...value, [l]: e.target.value })} className="bg-[var(--ink)]" />
    </div>
  );
};

export const ImageField = ({ label, value, onChange, testid }) => {
  const [busy, setBusy] = useState(false);
  const onFile = async (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setBusy(true);
    try { onChange(await fileToDataUrl(f)); } finally { setBusy(false); }
  };
  return (
    <Field label={label}>
      <div className="flex items-center gap-4">
        {value ? <img src={value} alt="" className="h-16 w-24 object-cover" /> : <div className="h-16 w-24 bg-white/5" />}
        <input type="file" accept="image/*" onChange={onFile} data-testid={`${testid}-file`} className="text-xs text-[var(--mist)] file:me-3 file:rounded-full file:border-0 file:bg-white/10 file:px-3 file:py-1.5 file:text-white" />
        {busy && <span className="text-xs text-[var(--mist)]">…</span>}
      </div>
    </Field>
  );
};
