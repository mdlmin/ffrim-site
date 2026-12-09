import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { useLang } from "../lib/i18n";
import { SOCIALS } from "../data/static";
import { Crest, SocialIcon } from "./Brand";
import { assetPath, imagePath } from "../lib/assetPath";

export const Footer = () => {
  const { t } = useLang();
  return (
    <footer className="grain relative overflow-hidden bg-[var(--ink)]" data-testid="site-footer">
      <div className="flag-rule" />
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-10 pt-20 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <Crest className="h-20 w-auto" />
            <div className="font-display text-xl font-black leading-tight">{t.fed}</div>
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-[var(--mist)]"><MapPin className="h-4 w-4" />{t.address}</p>
        </div>
        <div className="grid grid-cols-2 gap-8 lg:col-span-4">
          {[["/#actualites", t.nav.news], ["/#matchs", t.nav.results], ["/equipes-nationales/mauritanie-u-23/calendrier", "Mourabitounes U-23"], ["/#classements", t.nav.standings], ["/#mediatheque", t.nav.media], ["/#dtn", t.nav.dtn], ["/#documents", t.nav.docs]].map(([h, l]) => (
            <a key={h} href={assetPath(h)} className="text-sm text-white/80 transition-colors hover:text-[var(--gold)]">{l}</a>
          ))}
          <a href="https://www.ffrim.org/presse" target="_blank" rel="noreferrer" className="text-sm text-white/80 transition-colors hover:text-[var(--gold)]">Presse & accréditations</a>
        </div>
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-center gap-8 border-t border-white/10 px-5 py-8 md:px-6" aria-label="Institutions partenaires">
          {[
            { name: "Ministère de la Jeunesse et des Sports", logo: "mjs.png", href: "https://primature.gov.mr/fr/lien-utiles" },
            { name: "FIFA", logo: "fifa.png", href: "https://fr.fifa.com/" },
            { name: "CAF", logo: "caf.png", href: "https://www.cafonline.com/" },
          ].map((partner) => (
            <a key={partner.name} href={partner.href} target="_blank" rel="noreferrer" aria-label={partner.name}
              className="flex h-14 min-w-24 items-center justify-center rounded border border-white/10 bg-white/[0.03] px-4 transition-opacity hover:opacity-80">
              <img src={imagePath(`organizations/${partner.logo}`)} alt={partner.name} className="max-h-10 max-w-24 object-contain" />
            </a>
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
