import { motion } from "framer-motion";
import { Quote, User } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal } from "./Reveal";

export const PresidentMessage = ({ data }) => {
  const { t, pick } = useLang();
  return (
    <section id="president" className="relative overflow-hidden bg-[var(--ink-2)] py-24 md:py-32" data-testid="president-section">
      <div className="absolute inset-y-0 end-0 w-1/2 bg-[radial-gradient(circle_at_70%_40%,rgba(0,135,81,0.25),transparent_60%)]" />
      <div className="relative mx-auto grid max-w-[1400px] gap-12 px-5 md:px-6 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div className="absolute -start-4 -top-4 h-full w-full border border-[var(--green)]" />
            <motion.div whileHover={{ scale: 1.015 }} transition={{ duration: 0.5 }} className="relative aspect-[4/5] overflow-hidden bg-[var(--ink-3)]">
              {data?.photo ? (
                <img src={data.photo} alt={pick(data?.name)} data-testid="president-photo" className="h-full w-full object-cover object-top" />
              ) : (
                <div data-testid="president-photo-placeholder" className="flex h-full w-full flex-col items-center justify-center gap-3 text-[var(--mist)]">
                  <User className="h-24 w-24 opacity-40" strokeWidth={1} />
                  <span className="text-xs uppercase tracking-widest">[Photo du Président]</span>
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[var(--ink)] to-transparent" />
            </motion.div>
            <div className="absolute -bottom-6 end-6 bg-[var(--gold)] px-5 py-3 text-[var(--ink)]">
              <div className="font-display text-lg font-black uppercase leading-tight" data-testid="president-name">{pick(data?.name)}</div>
            </div>
          </div>
        </Reveal>
        <div className="flex flex-col justify-center lg:col-span-7">
          <Reveal>
            <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">{t.presKicker}</span>
            <h2 className="mt-4 font-display text-4xl font-black uppercase leading-none tracking-tight sm:text-5xl lg:text-6xl" data-testid="president-title">{t.presTitle}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative mt-10 pt-12">
              <Quote className="absolute start-0 top-0 h-10 w-10 text-[var(--green)] rtl:-scale-x-100" />
              <p className="relative whitespace-pre-line text-base leading-loose text-white/90 md:text-lg" data-testid="president-message">{pick(data?.message)}</p>
            </div>
            <div className="mt-10 flex items-center gap-4 border-t border-white/10 pt-6">
              <span className="h-px w-10 bg-[var(--gold)]" />
              <div>
                <div className="font-display text-xl font-bold">{pick(data?.name)}</div>
                <div className="text-sm text-[var(--mist)]" data-testid="president-role">{pick(data?.role)}</div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
