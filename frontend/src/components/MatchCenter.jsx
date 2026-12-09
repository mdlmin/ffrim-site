import { useState } from "react";
import { CalendarClock, MapPin, Shield } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal, SectionHead } from "./Reveal";

const TeamMark = ({ name, logo, side }) => (
  <div className={`flex min-w-0 flex-1 flex-col items-center gap-2 text-center md:gap-3 ${side === "away" ? "md:flex-row-reverse md:text-end" : "md:flex-row md:text-start"}`}>
    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/5 md:h-14 md:w-14">
      {logo ? <img src={logo} alt={name} className="h-9 w-9 object-contain md:h-10 md:w-10" /> : <Shield className="h-6 w-6 text-[var(--mist)]" />}
    </div>
    <span className="w-full break-words font-display text-sm font-bold uppercase leading-tight md:w-auto md:text-xl">{name}</span>
  </div>
);

const MatchRow = ({ m, idx }) => {
  const { fmtDate } = useLang();
  const done = m.status === "finished";
  return (
    <div data-testid={`match-row-${idx}`} className="group grid gap-4 border-b border-white/10 py-6 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-12 md:items-center md:gap-6 md:px-4">
      <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[var(--mist)] md:col-span-3 md:flex-col md:items-start md:gap-1">
        <span className="font-semibold text-[var(--gold)]">{m.competition}</span>
        <span className="flex items-center gap-1.5"><CalendarClock className="h-3.5 w-3.5" />{fmtDate(m.date, { weekday: "short", day: "2-digit", month: "short", year: "numeric" })}{m.time ? ` · ${m.time}` : ""}</span>
      </div>
      <div className="flex items-center gap-3 md:col-span-9 md:gap-6" dir="ltr">
        <TeamMark name={m.home} logo={m.home_logo} side="home" />
        <div className={`font-mono-x shrink-0 px-3 py-2 text-lg md:px-4 md:text-3xl ${done ? "bg-[var(--green)] text-white" : "border border-white/20 text-[var(--gold)]"}`} data-testid={`match-score-${idx}`}>
          {done ? `${m.home_score ?? "-"} - ${m.away_score ?? "-"}` : "VS"}
        </div>
        <TeamMark name={m.away} logo={m.away_logo} side="away" />
      </div>
      {m.venue && <div className="flex items-center gap-1.5 text-xs text-[var(--mist)] md:col-span-12 md:justify-center"><MapPin className="h-3.5 w-3.5" />{m.venue}</div>}
    </div>
  );
};

export const MatchCenter = ({ upcoming, results }) => {
  const { t } = useLang();
  const [tab, setTab] = useState(upcoming.length ? "up" : "res");
  const [competition, setCompetition] = useState("national");
  const allMatches = tab === "up" ? upcoming : results;
  const list = allMatches.filter((match) => {
    if (competition === "d1") return String(match.competition || "").includes("Super D1");
    if (competition === "national") return String(match.competition || "").includes("CAN") || match.home === "Mauritanie" || match.away === "Mauritanie";
    return true;
  });
  return (
    <section id="matchs" className="relative bg-[var(--ink-2)] py-24 md:py-32" data-testid="matches-section">
      <div className="mx-auto max-w-[1400px] px-5 md:px-6">
        <SectionHead index="02" id="matches" title={t.matchTitle} action={<span className="hidden shrink-0 text-xs uppercase tracking-widest text-[var(--mist)] sm:block">{t.team} · Mourabitounes</span>} />
        <Reveal className="mb-4 flex flex-wrap gap-2">
          {[["national", "Équipe nationale"], ["d1", "Super D1"]].map(([k, label]) => (
            <button key={k} data-testid={`matches-competition-${k}`} onClick={() => setCompetition(k)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${competition === k ? "border border-[var(--gold)] text-[var(--gold)]" : "border border-white/15 text-white/80 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </Reveal>
        <Reveal className="mb-6 flex flex-wrap gap-2">
          {[["up", t.upcoming], ["res", t.results]].map(([k, label]) => (
            <button key={k} data-testid={`matches-tab-${k}`} onClick={() => setTab(k)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors duration-300 ${tab === k ? "bg-[var(--gold)] text-[var(--ink)]" : "border border-white/15 text-white/80 hover:text-white"}`}>
              {label}
            </button>
          ))}
        </Reveal>
        <Reveal>
          {list.length ? list.slice(0, 6).map((m, k) => <MatchRow key={m.id} m={m} idx={k} />)
            : <p className="border-y border-white/10 py-14 text-center text-[var(--mist)]" data-testid="matches-empty">{t.noMatch}</p>}
        </Reveal>
      </div>
    </section>
  );
};
