import { Shield } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal, SectionHead } from "./Reveal";

const Table = ({ s, idx }) => {
  const { t } = useLang();
  return (
    <div className="h-full border border-white/10 bg-[var(--ink-2)]" data-testid={`standings-${s.key}`}>
      <div className="flex items-center gap-4 border-b border-white/10 p-5">
        <img src={s.logo} alt={s.name} className="h-12 w-12 object-contain" />
        <div>
          <div className="font-mono-x text-xs text-[var(--gold)]">0{idx + 1}</div>
          <h3 className="font-display text-2xl font-black uppercase">{s.name}</h3>
        </div>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="text-xs uppercase tracking-widest text-[var(--mist)]">
            <th className="px-5 py-3 text-start font-medium">#</th>
            <th className="py-3 text-start font-medium">{t.club}</th>
            <th className="px-2 py-3 font-medium">{t.played}</th>
            <th className="px-2 py-3 font-medium">{t.diff}</th>
            <th className="px-5 py-3 font-medium">{t.pts}</th>
          </tr>
        </thead>
        <tbody>
          {(s.rows || []).map((r, k) => (
            <tr key={r.team} className={`border-t border-white/5 transition-colors hover:bg-white/[0.03] ${r.team === "Mauritanie" ? "bg-[var(--green)]/15" : ""}`}>
              <td className="font-mono-x px-5 py-3 text-[var(--mist)]">{k + 1}</td>
              <td className="py-3"><span className="flex items-center gap-3 font-semibold">{r.logo ? <img src={r.logo} alt="" className="h-6 w-6 object-contain" /> : <Shield className="h-5 w-6 text-[var(--mist)]" />}{r.team}</span></td>
              <td className="px-2 py-3 text-center">{r.played ?? "–"}</td>
              <td className="px-2 py-3 text-center" dir="ltr">{r.diff == null ? "–" : r.diff > 0 ? `+${r.diff}` : r.diff}</td>
              <td className="px-5 py-3 text-center font-bold text-[var(--gold)]">{r.pts}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export const Standings = ({ data }) => {
  const { t } = useLang();
  if (!data.length) return null;
  return (
    <section id="classements" className="mx-auto max-w-[1400px] px-5 py-24 md:px-6 md:py-32" data-testid="standings-section">
      <SectionHead index="03" id="standings" title={t.standTitle} />
      <div className="grid gap-5 lg:grid-cols-2">
        {data.map((s, k) => <Reveal key={s.key} delay={k * 0.08}><Table s={s} idx={k} /></Reveal>)}
      </div>
      <p className="mt-5 text-xs text-[var(--mist)]">{t.seasonNote}</p>
    </section>
  );
};
