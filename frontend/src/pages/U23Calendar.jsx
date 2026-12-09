import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { CalendarDays, ChevronRight, ExternalLink, Shield, Trophy } from "lucide-react";
import { imagePath } from "../lib/assetPath";

const TEAM_BASE = "/equipes-nationales/mauritanie-u-23";
const OFFICIAL_U23 = "https://www.ffrim.org/equipes-nationales/mauritanie-u-23";
const YEARS = Array.from({ length: 2026 - 1988 + 1 }, (_, index) => 2026 - index);

const TABS = [
  { key: "news", label: "Actualités", href: `${TEAM_BASE}/news` },
  { key: "calendar", label: "Calendrier & résultats", href: `${TEAM_BASE}/calendrier` },
  { key: "selection", label: "Dernière sélection", href: `${TEAM_BASE}/derniere-selection` },
  { key: "staff", label: "Staff", href: `${TEAM_BASE}/staff` },
];

const GROUP = [
  { name: "Burkina", logo: "t-bfa.png" },
  { name: "Bénin", logo: "t-ben.png" },
  { name: "Mauritanie", logo: "t-mau.png" },
  { name: "Centrafrique", logo: "t-caf.png" },
];

const SHARE_LINKS = [
  ["Facebook", "https://www.facebook.com/sharer/sharer.php?u="],
  ["X", "https://twitter.com/intent/tweet?url="],
  ["LinkedIn", "https://www.linkedin.com/sharing/share-offsite/?url="],
];

const TeamMark = ({ name, logo }) => (
  <span className="flex items-center gap-3 font-semibold">
    {logo ? <img src={imagePath(logo)} alt="" className="h-8 w-8 object-contain" /> : <Shield className="h-6 w-6 text-[var(--mist)]" />}
    {name}
  </span>
);

const EmptyState = ({ children }) => (
  <div className="border border-white/10 bg-[var(--ink-2)] px-6 py-12 text-center text-[var(--mist)]">
    {children}
  </div>
);

const ResultsCard = () => (
  <section className="border border-white/10 bg-[var(--ink-2)]" aria-labelledby="u23-results-title">
    <div className="flex items-center gap-3 border-b border-white/10 p-5">
      <Trophy className="h-5 w-5 text-[var(--gold)]" />
      <h2 id="u23-results-title" className="font-display text-xl font-black uppercase">Résultats · Sélection A</h2>
    </div>
    <div className="p-5">
      <p className="text-xs uppercase tracking-widest text-[var(--gold)]">Q CAN 2023 · sam. 09/09/2023</p>
      <div className="mt-5 grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center" dir="ltr">
        <TeamMark name="Mauritanie" logo="t-mau.png" />
        <strong className="bg-[var(--green)] px-3 py-2 font-mono-x text-xl text-white">2 - 1</strong>
        <TeamMark name="Gabon" />
      </div>
    </div>
  </section>
);

export default function U23Calendar() {
  const { pathname } = useLocation();
  const [year, setYear] = useState(2026);
  const activeTab = TABS.find((tab) => pathname.endsWith(tab.href))?.key || "calendar";
  const shareUrl = encodeURIComponent(window.location.href);

  return (
    <main className="min-h-screen" data-testid="u23-page">
      <section className="border-b border-white/10 bg-[var(--ink-2)]">
        <div className="mx-auto max-w-[1400px] px-5 py-10 md:px-6 md:py-14">
          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[var(--mist)]">
            <Link to="/" className="hover:text-white">Accueil</Link>
            <ChevronRight className="h-4 w-4" />
            <span>Mourabitounes U-23</span>
            <ChevronRight className="h-4 w-4" />
            <span className="text-white">{TABS.find((tab) => tab.key === activeTab)?.label}</span>
          </div>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="flex items-center gap-5">
              <img src={imagePath("logo.png")} alt="Logo FFRIM" className="h-20 w-auto object-contain sm:h-24" />
              <div>
                <p className="font-mono-x text-xs uppercase tracking-widest text-[var(--gold)]">Équipes nationales</p>
                <h1 className="mt-2 font-display text-4xl font-black uppercase leading-none sm:text-6xl">Mauritanie U-23</h1>
              </div>
            </div>
            <div className="flex items-center gap-2" aria-label="Partager cette page">
              {SHARE_LINKS.map(([name, href]) => (
                <a key={name} href={`${href}${shareUrl}`} target="_blank" rel="noreferrer"
                  className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold transition-colors hover:border-[var(--gold)] hover:text-[var(--gold)]">
                  {name}
                </a>
              ))}
            </div>
          </div>
          <nav className="mt-10 flex gap-2 overflow-x-auto border-b border-white/10" aria-label="Navigation Mauritanie U-23">
            {TABS.map((tab) => (
              <Link key={tab.key} to={tab.href}
                className={`shrink-0 border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${activeTab === tab.key ? "border-[var(--gold)] text-[var(--gold)]" : "border-transparent text-[var(--mist)] hover:text-white"}`}
                aria-current={activeTab === tab.key ? "page" : undefined}>
                {tab.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-10 md:px-6 md:py-14 xl:grid-cols-12">
        <div className="space-y-8 xl:col-span-8">
          {activeTab === "calendar" ? (
            <>
              <section className="border border-white/10 bg-[var(--ink-2)]" aria-labelledby="u23-calendar-title">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
                  <div className="flex items-center gap-3">
                    <CalendarDays className="h-5 w-5 text-[var(--gold)]" />
                    <h2 id="u23-calendar-title" className="font-display text-2xl font-black uppercase">Calendrier & résultats</h2>
                  </div>
                  <label className="flex items-center gap-3 text-sm text-[var(--mist)]">
                    Saison
                    <select value={year} onChange={(event) => setYear(Number(event.target.value))}
                      className="rounded-sm border border-white/20 bg-[var(--ink)] px-4 py-2 text-white focus:border-[var(--gold)] focus:outline-none"
                      aria-label="Choisir la saison">
                      {YEARS.map((value) => <option key={value} value={value}>{value}</option>)}
                    </select>
                  </label>
                </div>
                {year === 2026 ? (
                  <div className="p-5 md:p-7">
                    <a href="https://www.ffrim.org/eliminatoires-coupe-d-afrique-des-nations-2027/calendrier"
                      target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[var(--gold)] hover:text-white">
                      Éliminatoires CAN 2027 <ExternalLink className="h-4 w-4" />
                    </a>
                    <p className="mt-3 text-[var(--mist)]">Aucun match U-23 publié pour la saison {year}. Consultez le classement du groupe ci-dessous.</p>
                  </div>
                ) : (
                  <div className="p-5 md:p-7">
                    <EmptyState>Aucun calendrier U-23 disponible pour {year} dans les données consultées.</EmptyState>
                  </div>
                )}
              </section>

              {year === 2026 && (
                <section className="border border-white/10 bg-[var(--ink-2)]" aria-labelledby="u23-group-title">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5">
                    <div>
                      <p className="font-mono-x text-xs uppercase tracking-widest text-[var(--gold)]">Compétition</p>
                      <h2 id="u23-group-title" className="mt-1 font-display text-2xl font-black uppercase">Q CAN 2027</h2>
                    </div>
                    <span className="text-xs uppercase tracking-widest text-[var(--mist)]">Classement du groupe</span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[560px] text-sm">
                      <thead>
                        <tr className="text-left text-xs uppercase tracking-widest text-[var(--mist)]">
                          <th className="px-5 py-4 font-medium">#</th>
                          <th className="py-4 font-medium">Équipe</th>
                          <th className="px-3 py-4 text-center font-medium">Pts</th>
                          <th className="px-3 py-4 text-center font-medium">J</th>
                          <th className="px-5 py-4 text-center font-medium">+/-</th>
                        </tr>
                      </thead>
                      <tbody>
                        {GROUP.map((team) => (
                          <tr key={team.name} className="border-t border-white/5">
                            <td className="px-5 py-4 font-mono-x text-[var(--mist)]">1</td>
                            <td className="py-4"><TeamMark name={team.name} logo={team.logo} /></td>
                            <td className="px-3 py-4 text-center font-bold text-[var(--gold)]">0</td>
                            <td className="px-3 py-4 text-center">0</td>
                            <td className="px-5 py-4 text-center">0</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="flex flex-wrap gap-3 border-t border-white/10 p-5">
                    <a href="https://www.ffrim.org/eliminatoires-coupe-d-afrique-des-nations-2027/classement"
                      target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-wide text-[var(--gold)] hover:text-white">
                      Classement des groupes →
                    </a>
                    <a href="https://www.ffrim.org/eliminatoires-coupe-d-afrique-des-nations-2027/calendrier"
                      target="_blank" rel="noreferrer" className="text-xs font-bold uppercase tracking-wide text-[var(--gold)] hover:text-white">
                      Calendrier & résultats →
                    </a>
                  </div>
                </section>
              )}
            </>
          ) : activeTab === "news" ? (
            <section aria-labelledby="u23-news-title">
              <h2 id="u23-news-title" className="mb-5 font-display text-3xl font-black uppercase">Actualités U-23</h2>
              <EmptyState>Pas d’articles U-23 publiés pour le moment.</EmptyState>
            </section>
          ) : activeTab === "selection" ? (
            <section aria-labelledby="u23-selection-title">
              <h2 id="u23-selection-title" className="mb-5 font-display text-3xl font-black uppercase">Dernière sélection</h2>
              <EmptyState>Aucune liste de joueurs U-23 n’est publiée dans les données consultées.</EmptyState>
            </section>
          ) : (
            <section aria-labelledby="u23-staff-title">
              <h2 id="u23-staff-title" className="mb-5 font-display text-3xl font-black uppercase">Staff de la sélection U-23</h2>
              <EmptyState>Aucune fiche du staff U-23 n’est publiée dans les données consultées.</EmptyState>
            </section>
          )}

          <section className="grid gap-4 sm:grid-cols-2" aria-label="Liens FFRIM">
            {[
              ["Équipe nationale A", "https://www.ffrim.org/equipes-nationales/mauritanie/calendrier"],
              ["Presse & accréditations", "https://www.ffrim.org/presse"],
            ].map(([label, href]) => (
              <a key={label} href={href} target="_blank" rel="noreferrer"
                className="flex items-center justify-between border border-white/10 bg-[var(--ink-2)] p-5 font-semibold transition-colors hover:border-[var(--gold)]">
                {label}<ExternalLink className="h-4 w-4 text-[var(--gold)]" />
              </a>
            ))}
          </section>
        </div>

        <aside className="space-y-6 xl:col-span-4">
          {activeTab === "calendar" && <ResultsCard />}
          <section className="border border-white/10 bg-[var(--ink-2)] p-5" aria-labelledby="u23-related-title">
            <h2 id="u23-related-title" className="font-display text-xl font-black uppercase">À voir aussi</h2>
            <p className="mt-4 text-sm text-[var(--mist)]">Pas d’articles pour le moment.</p>
            <a href={`${OFFICIAL_U23}/news`} target="_blank" rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[var(--gold)] hover:text-white">
              Actualités U-23 <ExternalLink className="h-4 w-4" />
            </a>
          </section>
          <section className="border border-white/10 bg-[var(--green)]/15 p-5">
            <p className="font-mono-x text-xs uppercase tracking-widest text-[var(--gold)]">FFRIM</p>
            <h2 className="mt-2 font-display text-2xl font-black uppercase">Presse & accréditations</h2>
            <p className="mt-3 text-sm text-[var(--mist)]">Retrouvez les informations et démarches pour les médias sur l’espace presse officiel.</p>
            <a href="https://www.ffrim.org/presse" target="_blank" rel="noreferrer"
              className="mt-5 inline-flex rounded-full border border-[var(--gold)] px-5 py-2 text-sm font-bold text-[var(--gold)] transition-colors hover:bg-[var(--gold)] hover:text-[var(--ink)]">
              Accéder à l’espace presse
            </a>
          </section>
          <a href="https://www.cafonline.com/" target="_blank" rel="noreferrer"
            className="flex items-center justify-between border border-white/10 bg-[var(--ink-2)] p-5 transition-colors hover:border-[var(--gold)]">
            <span><span className="block text-xs uppercase tracking-widest text-[var(--mist)]">Compétitions africaines</span><strong className="mt-1 block font-display text-xl font-black uppercase">CAF</strong></span>
            <img src={imagePath("organizations/caf.png")} alt="CAF" className="h-12 w-auto object-contain" />
          </a>
        </aside>
      </div>
    </main>
  );
}
