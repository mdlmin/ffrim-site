import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { useLang } from "../lib/i18n";

const EASE = [0.16, 1, 0.3, 1];

const MaskedTitle = ({ text, k }) => (
  <h1 key={k} data-testid="hero-title" className={`font-display font-black uppercase leading-[0.95] tracking-tight ${text.length > 70 ? "text-3xl sm:text-4xl lg:text-5xl" : "text-4xl sm:text-5xl lg:text-6xl"}`}>
    {text.split(" ").map((w, i) => (
      <span key={i} className="me-[0.25em] inline-block overflow-hidden pb-[0.08em] align-bottom">
        <motion.span className="inline-block" initial={{ y: "105%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.15 + i * 0.045, ease: EASE }}>
          {w}
        </motion.span>
      </span>
    ))}
  </h1>
);

export const Hero = ({ news }) => {
  const { t, pick, fmtDate, lang } = useLang();
  const slides = news.filter((n) => n.featured).slice(0, 4);
  const list = slides.length ? slides : news.slice(0, 4);
  const [i, setI] = useState(0);
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const giantX = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [4, -4]), { stiffness: 80, damping: 20 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-5, 5]), { stiffness: 80, damping: 20 });

  useEffect(() => {
    if (list.length < 2) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % list.length), 7000);
    return () => clearInterval(id);
  }, [list.length, i]);

  const cur = list[i];
  const go = (d) => setI((v) => (v + d + list.length) % list.length);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section ref={ref} onMouseMove={onMove} className="grain relative overflow-hidden bg-[var(--ink)]" data-testid="hero-section">
      <motion.div style={{ x: giantX }} aria-hidden className="pointer-events-none absolute -bottom-6 start-0 whitespace-nowrap font-display text-[22vw] font-black uppercase leading-none text-outline" dir="ltr">
        Mourabitounes
      </motion.div>
      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 pb-20 pt-10 md:px-6 lg:min-h-[calc(100vh-110px)] lg:grid-cols-12 lg:items-center lg:pb-28 lg:pt-12">
        <div className="relative z-10 lg:col-span-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease: EASE }} className="mb-6 flex items-center gap-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--red)]" />
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">{t.heroKicker} · {t.fedShort}</span>
          </motion.div>
          {cur ? (
            <>
              <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-widest text-[var(--mist)]">
                <span className="rounded-full bg-[var(--green)] px-3 py-1 font-semibold text-white">{pick(cur.category)}</span>
                <span data-testid="hero-date">{fmtDate(cur.date)}</span>
              </div>
              <MaskedTitle text={pick(cur.title)} k={`${cur.id}-${lang}`} />
              <motion.p key={`p-${cur.id}-${lang}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6, duration: 0.7 }} className="mt-6 max-w-xl text-sm leading-relaxed text-[var(--mist)] sm:text-base">
                {pick(cur.excerpt)}
              </motion.p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link to={`/actualites/${cur.id}`} data-testid="hero-read-more" className="group inline-flex items-center gap-3 rounded-full bg-[var(--gold)] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[var(--ink)] transition-transform duration-300 hover:-translate-y-0.5">
                  {t.readMore}
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </Link>
                <div className="flex items-center gap-2" dir="ltr">
                  <button onClick={() => go(-1)} data-testid="hero-prev" aria-label={t.prev} className="rounded-full border border-white/20 p-3 transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"><ArrowLeft className="h-4 w-4" /></button>
                  <span className="font-mono-x w-16 text-center text-sm" data-testid="hero-counter">{String(i + 1).padStart(2, "0")}/{String(list.length).padStart(2, "0")}</span>
                  <button onClick={() => go(1)} data-testid="hero-next" aria-label={t.next} className="rounded-full border border-white/20 p-3 transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]"><ArrowRight className="h-4 w-4" /></button>
                </div>
              </div>
            </>
          ) : <div className="h-72" />}
        </div>

        <div className="relative lg:col-span-6" style={{ perspective: 1200 }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, y }} className="relative aspect-[4/3] w-full sm:aspect-[16/11]">
            <div className="absolute -inset-3 rounded-[2px] border border-[var(--gold)]/30" />
            <div className="absolute inset-0 overflow-hidden bg-[var(--ink-2)]" style={{ clipPath: "polygon(0 0, 100% 0, 100% 88%, 88% 100%, 0 100%)" }}>
              <AnimatePresence initial={false}>
                {cur && (
                  <motion.img key={cur.id} src={cur.image} alt={pick(cur.title)} data-testid="hero-image"
                    initial={{ opacity: 0, scale: 1.12 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: EASE }}
                    className="absolute inset-0 h-full w-full object-cover" />
                )}
              </AnimatePresence>
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,transparent_30%,rgba(7,11,9,0.75)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[rgba(7,11,9,0.85)] to-transparent" />
            </div>
            <div className="absolute bottom-5 start-5 flex gap-1.5">
              {list.map((n, k) => (
                <button key={n.id} onClick={() => setI(k)} data-testid={`hero-dot-${k}`} aria-label={`slide ${k + 1}`} className="h-1 w-8 overflow-hidden bg-white/25">
                  {k === i && <motion.span key={`bar-${i}`} className="block h-full bg-[var(--gold)]" initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 7, ease: "linear" }} />}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
