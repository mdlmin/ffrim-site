import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { api } from "../lib/api";
import { useLang } from "../lib/i18n";
import { STATIC_NEWS } from "../data/static";

export default function Article() {
  const { id } = useParams();
  const { t, pick, fmtDate } = useLang();
  const [n, setN] = useState(() => STATIC_NEWS.find((article) => article.id === id) ?? null);
  const [err, setErr] = useState(false);
  useEffect(() => {
    window.scrollTo(0, 0);
    const fallback = STATIC_NEWS.find((article) => article.id === id);
    setN(fallback ?? null);
    setErr(false);
    api.get(`/news/${id}`).then((r) => {
      if (r?.data) setN(r.data);
      else if (!fallback) setErr(true);
    }).catch(() => {
      if (!fallback) setErr(true);
    });
  }, [id]);

  if (err) return <main className="px-5 py-32 text-center text-[var(--mist)]" data-testid="article-not-found">404</main>;
  if (!n) return <main className="min-h-[60vh]" />;
  return (
    <main data-testid="article-page">
      <div className="relative h-[46vh] min-h-[300px] overflow-hidden md:h-[60vh]">
        <motion.img initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} src={n.image} alt={pick(n.title)} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[rgba(7,11,9,0.4)] to-transparent" />
      </div>
      <article className="relative mx-auto -mt-40 max-w-4xl px-5 pb-24 md:px-6">
        <Link to="/actualites" data-testid="article-back" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[var(--gold)]">
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />{t.back}
        </Link>
        <div className="mb-4 flex items-center gap-3 text-xs uppercase tracking-widest">
          <span className="rounded-full bg-[var(--green)] px-3 py-1 font-semibold">{pick(n.category)}</span>
          <span className="text-white/80">{t.published} {fmtDate(n.date, { day: "numeric", month: "long", year: "numeric" })}</span>
        </div>
        <h1 className="font-display text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl" data-testid="article-title">{pick(n.title)}</h1>
        <div className="flag-rule my-10 w-24" />
        <div className="whitespace-pre-line text-base leading-loose text-white/90 md:text-lg" data-testid="article-body">{pick(n.body) || pick(n.excerpt)}</div>
      </article>
    </main>
  );
}
