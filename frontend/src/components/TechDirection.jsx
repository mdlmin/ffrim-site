import { GraduationCap, Flag, Sprout, FileDown } from "lucide-react";
import { useLang } from "../lib/i18n";
import { DOCUMENTS } from "../data/static";
import { Reveal, SectionHead } from "./Reveal";

export const TechDirection = () => {
  const { t, fmtDate } = useLang();
  const cards = [[GraduationCap, t.dtn1], [Flag, t.dtn2], [Sprout, t.dtn3]];
  return (
    <section id="dtn" className="mx-auto max-w-[1400px] px-5 py-24 md:px-6 md:py-32" data-testid="dtn-section">
      <SectionHead index="06" id="dtn" title={t.dtnTitle} />
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <p className="text-base leading-relaxed text-white/85 md:text-lg">{t.dtnDesc}</p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
          {cards.map(([Icon, [title, desc]], k) => (
            <Reveal key={title} delay={k * 0.08}>
              <div data-testid={`dtn-card-${k}`} className="group h-full border border-white/10 p-6 transition-colors duration-500 hover:border-[var(--green)] hover:bg-[var(--green)]/10">
                <Icon className="h-8 w-8 text-[var(--gold)] transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} />
                <h3 className="mt-8 font-display text-xl font-extrabold uppercase">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--mist)]">{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div id="documents" className="mt-24">
        <SectionHead index="07" id="docs" title={t.docsTitle} action={<a href="https://www.ffrim.org/documents" target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold uppercase text-[var(--gold)]">{t.seeAll}</a>} />
        {DOCUMENTS.map((d) => (
          <Reveal key={d.href}>
            <a href={d.href} target="_blank" rel="noreferrer" data-testid="doc-download" className="group flex items-center gap-6 border border-white/10 bg-[var(--ink-2)] p-4 transition-colors hover:border-[var(--gold)] md:p-6">
              <img src={d.img} alt={d.title} className="h-28 w-20 object-cover md:h-36 md:w-28" />
              <div className="flex-1">
                <div className="text-xs uppercase tracking-widest text-[var(--mist)]">PDF · {fmtDate(d.date)}</div>
                <div className="mt-2 font-display text-2xl font-extrabold">{d.title}</div>
              </div>
              <span className="hidden items-center gap-2 text-sm font-semibold uppercase text-[var(--gold)] sm:flex"><FileDown className="h-5 w-5" />{t.download}</span>
              <FileDown className="h-6 w-6 text-[var(--gold)] sm:hidden" />
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
};
