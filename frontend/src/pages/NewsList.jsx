import { useEffect, useState } from "react";
import { api, asList } from "../lib/api";
import { useLang } from "../lib/i18n";
import { NewsCard } from "../components/LatestNews";
import { Reveal } from "../components/Reveal";
import { STATIC_NEWS } from "../data/static";

export default function NewsList() {
  const { t } = useLang();
  const [news, setNews] = useState(STATIC_NEWS);
  useEffect(() => {
    api.get("/news?limit=100").then((r) => {
      const data = asList(r);
      if (data.length) setNews(data);
    }).catch(() => {});
  }, []);
  return (
    <main className="mx-auto max-w-[1400px] px-5 py-16 md:px-6 md:py-24" data-testid="news-list-page">
      <Reveal>
        <span className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--gold)]">FFRIM</span>
        <h1 className="mt-3 font-display text-5xl font-black uppercase tracking-tight lg:text-7xl">{t.nav.news}</h1>
      </Reveal>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {news.map((n, k) => <Reveal key={n.id} delay={(k % 3) * 0.06}><NewsCard n={n} idx={k} /></Reveal>)}
      </div>
    </main>
  );
}
