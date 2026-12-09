import { useEffect, useState } from "react";
import { api, asList } from "../lib/api";
import { Hero } from "../components/Hero";
import { LatestNews } from "../components/LatestNews";
import { MatchCenter } from "../components/MatchCenter";
import { PresidentMessage } from "../components/PresidentMessage";
import { Standings } from "../components/Standings";
import { Projects } from "../components/Projects";
import { Media } from "../components/Media";
import { TechDirection } from "../components/TechDirection";
import { EditorialMarquee, Partners } from "../components/Partners";
import { STATIC_NEWS, STATIC_MATCHES, STATIC_STANDINGS } from "../data/static";
import { imagePath } from "../lib/assetPath";

export default function Home() {
  const [news, setNews] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [results, setResults] = useState([]);
  const [standings, setStandings] = useState([]);
  const [president, setPresident] = useState(null);

  useEffect(() => {
    setNews(STATIC_NEWS);
    setUpcoming(STATIC_MATCHES.filter((m) => m.status === "upcoming"));
    setResults(STATIC_MATCHES.filter((m) => m.status === "finished"));
    setStandings(STATIC_STANDINGS);
    setPresident({
      name: { fr: "M. Ahmed Yahya", ar: "السيد أحمد يحيى", en: "Mr. Ahmed Yahya" },
      role: { fr: "Président de la Fédération", ar: "رئيس الاتحاد", en: "President of the Federation" },
      message: {
        fr: "Bienvenue sur le nouveau site officiel de la Fédération de Football de la République Islamique de Mauritanie.",
        ar: "مرحبا بكم في الموقع الرسمي الجديد للاتحاد الموريتاني لكرة القدم.",
        en: "Welcome to the new official website of the Football Federation of the Islamic Republic of Mauritania.",
      },
      photo: imagePath("photo-president.jpg"),
    });
    api.get("/news?limit=12").then((r) => { const d = asList(r); if (d.length) setNews(d); }).catch(() => {});
    api.get("/matches?status=upcoming").then((r) => { const d = asList(r); if (d.length) setUpcoming(d); }).catch(() => {});
    api.get("/matches?status=finished").then((r) => { const d = asList(r); if (d.length) setResults(d); }).catch(() => {});
    api.get("/standings").then((r) => { const d = asList(r); if (d.length) setStandings(d); }).catch(() => {});
    api.get("/president").then((r) => { if (r?.data) setPresident(r.data); }).catch(() => {});
  }, []);

  return (
    <main data-testid="home-page">
      <Hero news={news} />
      <EditorialMarquee />
      <LatestNews news={news} />
      <MatchCenter key={`${upcoming.length}-${results.length}`} upcoming={upcoming} results={results} />
      <PresidentMessage data={president} />
      <Projects />
      <Standings data={standings} />
      <Media />
      <TechDirection />
      <Partners />
    </main>
  );
}
