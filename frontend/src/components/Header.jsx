import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useLang } from "../lib/i18n";
import { SOCIALS } from "../data/static";
import { Crest, SocialIcon } from "./Brand";
import { assetPath } from "../lib/assetPath";

const LANGS = [["fr", "FR"], ["ar", "ع"], ["en", "EN"]];

const LangSwitch = () => {
  const { lang, setLang } = useLang();
  return (
    <div className="flex items-center rounded-full border border-white/15 p-0.5" data-testid="lang-switcher">
      {LANGS.map(([k, label]) => (
        <button key={k} data-testid={`lang-${k}`} onClick={() => setLang(k)}
          className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors duration-300 ${lang === k ? "bg-[var(--gold)] text-[var(--ink)]" : "text-white/75 hover:text-white"}`}>
          {label}
        </button>
      ))}
    </div>
  );
};

const TopBar = () => {
  const { t } = useLang();
  return (
    <div className="hidden border-b border-white/10 bg-[var(--ink)] md:block">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2 text-xs text-[var(--mist)]">
        <div className="flex gap-6">
          <a href="https://www.ffrim.org/ffrim-tv" target="_blank" rel="noreferrer" className="hover:text-white">{t.tv}</a>
          <a href="https://www.ffrim.org/presse" target="_blank" rel="noreferrer" className="hover:text-white">{t.press}</a>
          <a href="https://www.ffrim.org/ffrim-awards" target="_blank" rel="noreferrer" className="hover:text-white">{t.awards}</a>
        </div>
        <div className="flex items-center gap-4">
          {SOCIALS.map((s) => (
            <a key={s.key} href={s.href} target="_blank" rel="noreferrer" data-testid={`top-social-${s.key}`} className="transition-colors hover:text-[var(--gold)]"><SocialIcon name={s.key} className="h-3.5 w-3.5" /></a>
          ))}
        </div>
      </div>
    </div>
  );
};

export const Header = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const items = [["/#actualites", t.nav.news], ["/#matchs", t.nav.results], ["/equipes-nationales/mauritanie-u-23/calendrier", "Mourabitounes U-23"], ["/#classements", t.nav.standings], ["/#projets", t.projNav], ["/#mediatheque", t.nav.media], ["/actualites", t.seeAll + " · " + t.nav.news]].map(([href, label]) => [assetPath(href), label]);
  return (
    <header className="sticky top-0 z-50" data-testid="site-header">
      <TopBar />
      <div className={`transition-colors duration-500 ${scrolled ? "bg-[rgba(7,11,9,0.82)] backdrop-blur-xl" : "bg-[var(--ink)]"} border-b border-white/10`}>
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-5 py-3 md:px-6">
          <Link to="/" className="flex items-center gap-3" data-testid="header-home-link">
            <Crest className="h-11 w-auto md:h-12" />
            <div className="leading-tight">
              <div className="font-display text-lg font-black tracking-tight">FFRIM</div>
              <div className="max-w-[180px] text-[11px] leading-snug text-[var(--mist)] sm:max-w-none">{t.fed}</div>
            </div>
          </Link>
          <nav className="hidden items-center gap-7 lg:flex">
            {items.slice(0, 6).map(([href, label]) => (
              <a key={href} href={href} className="group relative text-sm font-medium text-white/85 transition-colors hover:text-white" data-testid={`nav-${href.replace(/[^a-z]/g, "")}`}>
                {label}
                <span className="absolute -bottom-1 start-0 h-px w-0 bg-[var(--gold)] transition-[width] duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <LangSwitch />
            <button className="rounded-full border border-white/15 p-2 lg:hidden" onClick={() => setOpen(!open)} data-testid="mobile-menu-toggle" aria-label="menu">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-white/10 px-5 pb-6 pt-2 lg:hidden" data-testid="mobile-menu">
            {items.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 font-display text-xl font-bold">{label}</a>
            ))}
            <a href="https://www.ffrim.org/presse" target="_blank" rel="noreferrer" onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 font-display text-xl font-bold">Presse</a>
            <div className="mt-4 flex gap-4 text-[var(--mist)]">
              {SOCIALS.map((s) => <a key={s.key} href={s.href} target="_blank" rel="noreferrer"><SocialIcon name={s.key} className="h-5 w-5" /></a>)}
            </div>
          </div>
        )}
      </div>
      <div className="flag-rule" />
    </header>
  );
};

export const AdminNavLink = () => <NavLink to="/admin">Admin</NavLink>;
