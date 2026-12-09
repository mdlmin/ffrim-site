import { Star } from "lucide-react";
import { useLang } from "../lib/i18n";
import { PARTNERS, LINKS } from "../data/static";
import { Reveal } from "./Reveal";

export const EditorialMarquee = () => {
  const { t } = useLang();
  const words = [...t.marquee, ...t.marquee];
  return (
    <div className="marquee-wrap overflow-hidden border-y border-white/10 bg-[var(--green)] py-5" dir="ltr" data-testid="editorial-marquee">
      <div className="marquee-track flex items-center gap-10">
        {[...words, ...words].map((w, k) => (
          <span key={k} className="flex items-center gap-10 whitespace-nowrap font-display text-3xl font-black uppercase tracking-tight md:text-5xl">
            {w}<Star className="h-6 w-6 fill-[var(--gold)] text-[var(--gold)]" />
          </span>
        ))}
      </div>
    </div>
  );
};

export const Partners = () => {
  const { t } = useLang();
  const row = Array.from({ length: 6 }, () => PARTNERS).flat();
  return (
    <section className="py-24 md:py-32" data-testid="partners-section">
      <div className="mx-auto mb-14 grid max-w-[1400px] gap-8 px-5 md:px-6 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <span className="font-mono-x text-xs text-[var(--gold)]">08</span>
          <h2 className="mt-3 font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl">{t.partnerCta}</h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col justify-end lg:col-span-5">
          <p className="text-[var(--mist)]">{t.partnerDesc}</p>
          <a href="https://www.facebook.com/ffrim/" target="_blank" rel="noreferrer" data-testid="partner-contact" className="mt-5 inline-flex w-fit rounded-full border border-[var(--gold)] px-6 py-3 text-sm font-bold uppercase text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-[var(--ink)]">{t.contactUs}</a>
        </Reveal>
      </div>
      <div className="marquee-wrap overflow-hidden border-y border-white/10 bg-white py-8" dir="ltr" data-testid="partners-marquee">
        <div className="marquee-track fast flex items-center gap-20">
          {[...row, ...row].map((p, k) => (
            <a key={k} href={p.href} target="_blank" rel="noreferrer" className="shrink-0"><img src={p.logo} alt={p.name} className="h-12 w-auto object-contain md:h-14" /></a>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-10 flex max-w-[1400px] flex-wrap gap-3 px-5 md:px-6">
        {LINKS.map((l) => (
          <a key={l.name} href={l.href} target="_blank" rel="noreferrer" data-testid={`useful-link-${l.name}`} className="rounded-full border border-white/15 px-5 py-2 text-sm font-semibold text-white/85 transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]">{l.name}</a>
        ))}
      </div>
    </section>
  );
};
