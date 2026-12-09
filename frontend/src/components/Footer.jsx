import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useLang } from "../lib/i18n";
import { SOCIALS } from "../data/static";
import { Crest, SocialIcon } from "./Brand";
import { assetPath } from "../lib/assetPath";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="grain relative overflow-hidden bg-[var(--ink)]" data-testid="site-footer">
      <div className="flag-rule" />
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-10 pt-20 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <Crest className="h-16 w-auto" />
            <div className="font-display text-xl font-black leading-tight">{t.fed}</div>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-[var(--mist)]"><MapPin className="h-4 w-4" />{t.address}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 lg:col-span-4">
          {[["/#actualites", t.nav.news], ["/#matchs", t.nav.results], ["/#classements", t.nav.standings], ["/#mediatheque", t.nav.media], ["/#dtn", t.nav.dtn], ["/#documents", t.nav.docs]].map(([h, l]) => (
            <a key={h} href={assetPath(h)} className="text-sm text-white/80 transition-colors hover:text-[var(--gold)]">{l}</a>
          ))}
        </div>
        <div className="lg:col-span-3">
          <div className="text-xs uppercase tracking-widest text-[var(--mist)]">{t.follow}</div>
          <div className="mt-4 flex gap-3">
            {SOCIALS.map((s) => (
              <a key={s.key} href={s.href} target="_blank" rel="noreferrer" data-testid={`footer-social-${s.key}`} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-[var(--ink)]">
                <SocialIcon name={s.key} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="relative px-5 md:px-6" dir="ltr">
        <div className="font-display text-[26vw] font-black uppercase leading-[0.8] tracking-tighter text-white/[0.05] lg:text-[20vw]">FFRIM</div>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3 border-t border-white/10 px-5 py-6 text-xs text-[var(--mist)] md:px-6">
        <span>© {new Date().getFullYear()} FFRIM — {t.rights}</span>
        <Link to="/admin" data-testid="footer-admin-link" className="hover:text-white">Admin</Link>
      </div>
    </footer>
  );
};
