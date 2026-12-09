import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal, SectionHead } from "./Reveal";

export const NewsCard = ({ n, big = false, idx }) => {
  const { pick, fmtDate } = useLang();
  return (
    <Link to={`/actualites/${n.id}`} data-testid={`news-card-${idx}`} className="group relative block h-full overflow-hidden bg-[var(--ink-2)]">
      <div className={`relative overflow-hidden ${big ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[520px]" : "aspect-[16/9]"}`}>
        <motion.img src={n.image} alt={pick(n.title)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,11,9,0.97)] via-[rgba(7,11,9,0.65)] to-[rgba(7,11,9,0.1)]" />
        <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
          <div className="mb-3 flex items-center gap-3 text-xs uppercase tracking-widest">
            <span className="text-[var(--gold)]">{pick(n.category)}</span>
            <span className="h-px w-6 bg-white/30" />
            <span className="text-white/75">{fmtDate(n.date)}</span>
          </div>
          <h3 className={`font-display font-extrabold leading-tight tracking-tight ${big ? "text-2xl md:text-4xl" : "text-lg md:text-xl"}`}>{pick(n.title)}</h3>
          {big && <p className="mt-3 line-clamp-2 max-w-2xl text-sm text-white/80">{pick(n.excerpt)}</p>}
        </div>
        <span className="absolute end-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--gold)] text-[var(--ink)] opacity-0 transition-[opacity,transform] duration-300 group-hover:rotate-45 group-hover:opacity-100">
          <ArrowUpRight className="h-5 w-5" />
        </span>
      </div>
    </Link>
  );
};

export const LatestNews = ({ news }) => {
  const { t } = useLang();
  const [first, ...rest] = news;
  if (!first) return null;
  return (
    <section id="actualites" className="mx-auto max-w-[1400px] px-5 py-24 md:px-6 md:py-32" data-testid="news-section">
      <SectionHead index="01" id="news" title={t.newsTitle} action={
        <Link to="/actualites" data-testid="news-see-all" className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold uppercase tracking-wide text-[var(--gold)]">
          {t.seeAll}<ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
        </Link>
      } />
      <div className="grid gap-5 lg:grid-cols-12">
        <Reveal className="lg:col-span-7 lg:row-span-2"><NewsCard n={first} big idx={0} /></Reveal>
        {rest.slice(0, 2).map((n, k) => (
          <Reveal key={n.id} delay={0.08 * (k + 1)} className="lg:col-span-5"><NewsCard n={n} idx={k + 1} /></Reveal>
        ))}
      </div>
      {rest.length > 2 && (
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.slice(2, 5).map((n, k) => (
            <Reveal key={n.id} delay={0.06 * k}><NewsCard n={n} idx={k + 3} /></Reveal>
          ))}
        </div>
      )}
    </section>
  );
};
