import { useState } from "react";
import { Play, X, ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "./ui/dialog";
import { useLang } from "../lib/i18n";
import { PHOTOS, VIDEOS } from "../data/static";
import { Reveal, SectionHead } from "./Reveal";

const Photos = () => (
  <div className="grid gap-5 md:grid-cols-3">
    {PHOTOS.map((p, k) => (
      <Reveal key={p.img} delay={k * 0.08} className={k === 0 ? "md:col-span-2 md:row-span-2" : ""}>
        <a href={p.href} target="_blank" rel="noreferrer" data-testid={`photo-${k}`} className="group relative block h-full overflow-hidden">
          <div className={`relative ${k === 0 ? "aspect-[4/3] md:aspect-auto md:h-full" : "aspect-[4/3]"}`}>
            <img src={p.img} alt={p.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[rgba(7,11,9,0.9)] to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
              <span className="font-display text-lg font-extrabold uppercase md:text-2xl" dir="ltr">{p.title}</span>
              <ArrowUpRight className="h-5 w-5 text-[var(--gold)] transition-transform group-hover:rotate-45" />
            </div>
          </div>
        </a>
      </Reveal>
    ))}
  </div>
);

const Videos = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(null);
  return (
    <>
      <div className="grid gap-5 md:grid-cols-3">
        {VIDEOS.map((v, k) => (
          <Reveal key={v.id} delay={k * 0.08}>
            <button onClick={() => setOpen(v)} data-testid={`video-${k}`} className="group block w-full text-start">
              <div className="relative aspect-video overflow-hidden bg-[var(--ink-3)]">
                <img src={`https://img.youtube.com/vi/${v.id}/hqdefault.jpg`} alt={v.title} className="h-full w-full object-cover opacity-85 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-100" />
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-[var(--gold)] text-[var(--ink)] transition-transform duration-300 group-hover:scale-110"><Play className="ms-0.5 h-5 w-5 fill-current" /></span>
                </span>
              </div>
              <div className="mt-3 text-xs uppercase tracking-widest text-[var(--gold)]">FFRIM TV · {t.watch}</div>
              <div className="mt-1 font-display text-lg font-bold leading-snug" dir="ltr">{v.title}</div>
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-4xl border-white/10 bg-black p-0" data-testid="video-modal">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          {open && <iframe className="aspect-video w-full" src={`https://www.youtube.com/embed/${open.id}?autoplay=1`} title={open.title} allow="autoplay; encrypted-media" allowFullScreen />}
        </DialogContent>
      </Dialog>
    </>
  );
};

export const Media = () => {
  const { t } = useLang();
  return (
    <section id="mediatheque" className="bg-[var(--ink-2)] py-24 md:py-32" data-testid="media-section">
      <div className="mx-auto max-w-[1400px] px-5 md:px-6">
        <SectionHead index="04" id="photos" title={t.photos} action={<a href="https://www.ffrim.org/albums" target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold uppercase text-[var(--gold)]">{t.seeAll}</a>} />
        <Photos />
        <div className="h-24" />
        <SectionHead index="05" id="videos" title={t.videos} action={<a href="https://www.ffrim.org/ffrim-tv" target="_blank" rel="noreferrer" className="shrink-0 text-sm font-semibold uppercase text-[var(--gold)]">{t.seeAll}</a>} />
        <Videos />
      </div>
    </section>
  );
};

export { X };
