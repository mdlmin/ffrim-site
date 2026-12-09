import { createContext, useContext, useEffect, useState, useCallback } from "react";

const DICT = {
  fr: {
    fed: "Fédération de Football de la Mauritanie", fedShort: "FFRIM",
    nav: { home: "Accueil", news: "Actualités", results: "Résultats", standings: "Classements", media: "Médiathèque", dtn: "Direction technique", docs: "Documents" },
    tv: "FFRIM TV", press: "Presse", awards: "FFRIM Awards",
    readMore: "Lire l'article", next: "Suivant", prev: "Précédent",
    presTitle: "Le mot du Président", presKicker: "Message officiel",
    newsTitle: "Dernières actualités", seeAll: "Voir tout", back: "Retour aux actualités", published: "Publié le",
    matchTitle: "Matchs & résultats", upcoming: "Matchs à venir", results: "Résultats récents", noMatch: "Aucun match programmé pour le moment.", team: "Sélection A",
    standTitle: "Classements", pts: "Pts", played: "J", diff: "+/-", club: "Équipe", seasonNote: "Saison en cours — classement mis à jour après chaque journée.",
    photos: "Photothèque", videos: "Vidéothèque", watch: "Regarder",
    dtnTitle: "Direction technique nationale", dtnDesc: "Formation des entraîneurs, développement des arbitres et structuration du football des jeunes en Mauritanie.",
    dtn1: ["Licences CAF", "Parcours de formation des entraîneurs aux standards CAF."], dtn2: ["Arbitrage", "Cours FIFA/MA et accompagnement des arbitres Jeunes Talents."], dtn3: ["Football des jeunes", "Championnats nationaux U15 et U17 et détection des talents."],
    docsTitle: "Documents officiels", download: "Télécharger",
    partners: "Partenaires", partnerCta: "Devenez partenaire de la FFRIM", partnerDesc: "Associez votre marque aux Mourabitounes et au football mauritanien à tous les niveaux.", contactUs: "Nous contacter",
    follow: "Suivez-nous", address: "Siège de la FFRIM, Nouakchott, Mauritanie", rights: "Tous droits réservés.",
    marquee: ["Mourabitounes", "Super D1", "CAN 2027", "Nouakchott", "Unis derrière nos couleurs"],
    heroKicker: "Site officiel", coach: "Sélectionneur national",
    projTitle: "Les projets de la FFRIM", projDesc: "Infrastructures, formation des jeunes et éducation : les chantiers qui construisent l'avenir du football mauritanien, avec le soutien de la FIFA.", projNav: "Projets",
  },
  ar: {
    fed: "الاتحاد الموريتاني لكرة القدم", fedShort: "FFRIM",
    nav: { home: "الرئيسية", news: "الأخبار", results: "النتائج", standings: "الترتيب", media: "الوسائط", dtn: "الإدارة الفنية", docs: "الوثائق" },
    tv: "FFRIM TV", press: "الصحافة", awards: "جوائز FFRIM",
    readMore: "اقرأ المقال", next: "التالي", prev: "السابق",
    presTitle: "كلمة الرئيس", presKicker: "رسالة رسمية",
    newsTitle: "آخر الأخبار", seeAll: "عرض الكل", back: "العودة إلى الأخبار", published: "نشر في",
    matchTitle: "المباريات والنتائج", upcoming: "المباريات القادمة", results: "النتائج الأخيرة", noMatch: "لا توجد مباريات مبرمجة حاليا.", team: "المنتخب الأول",
    standTitle: "الترتيب", pts: "نقاط", played: "لعب", diff: "+/-", club: "الفريق", seasonNote: "الموسم جارٍ — يتم تحديث الترتيب بعد كل جولة.",
    photos: "معرض الصور", videos: "مكتبة الفيديو", watch: "شاهد",
    dtnTitle: "الإدارة الفنية الوطنية", dtnDesc: "تكوين المدربين وتطوير الحكام وهيكلة كرة القدم للفئات السنية في موريتانيا.",
    dtn1: ["رخص الكاف", "مسار تكوين المدربين وفق معايير الكاف."], dtn2: ["التحكيم", "دورات FIFA/MA ومرافقة الحكام الشباب."], dtn3: ["كرة القدم للشباب", "البطولات الوطنية لأقل من 15 و17 سنة واكتشاف المواهب."],
    docsTitle: "الوثائق الرسمية", download: "تحميل",
    partners: "الشركاء", partnerCta: "كن شريكا للاتحاد", partnerDesc: "اربط علامتك التجارية بالمرابطون وبكرة القدم الموريتانية على جميع المستويات.", contactUs: "اتصل بنا",
    follow: "تابعونا", address: "مقر الاتحاد، نواكشوط، موريتانيا", rights: "جميع الحقوق محفوظة.",
    marquee: ["المرابطون", "الدوري الممتاز", "كأس أمم إفريقيا 2027", "نواكشوط", "متحدون خلف ألواننا"],
    heroKicker: "الموقع الرسمي", coach: "المدرب الوطني",
    projTitle: "مشاريع الاتحاد", projDesc: "البنية التحتية وتكوين الشباب والتعليم: الأوراش التي تبني مستقبل كرة القدم الموريتانية بدعم من الفيفا.", projNav: "المشاريع",
  },
  en: {
    fed: "Mauritanian Football Federation", fedShort: "FFRIM",
    nav: { home: "Home", news: "News", results: "Results", standings: "Standings", media: "Media", dtn: "Technical", docs: "Documents" },
    tv: "FFRIM TV", press: "Press", awards: "FFRIM Awards",
    readMore: "Read article", next: "Next", prev: "Previous",
    presTitle: "A word from the President", presKicker: "Official message",
    newsTitle: "Latest news", seeAll: "See all", back: "Back to news", published: "Published on",
    matchTitle: "Fixtures & results", upcoming: "Upcoming matches", results: "Recent results", noMatch: "No matches scheduled at the moment.", team: "National Team",
    standTitle: "Standings", pts: "Pts", played: "P", diff: "+/-", club: "Team", seasonNote: "Season in progress — table updated after every matchday.",
    photos: "Photo gallery", videos: "Video gallery", watch: "Watch",
    dtnTitle: "National Technical Directorate", dtnDesc: "Coach education, referee development and a structured youth football pathway across Mauritania.",
    dtn1: ["CAF licences", "Coach education pathway to CAF standards."], dtn2: ["Refereeing", "FIFA/MA courses and support for Young Talent referees."], dtn3: ["Youth football", "U15 and U17 national championships and talent scouting."],
    docsTitle: "Official documents", download: "Download",
    partners: "Partners", partnerCta: "Become an FFRIM partner", partnerDesc: "Associate your brand with the Mourabitounes and Mauritanian football at every level.", contactUs: "Contact us",
    follow: "Follow us", address: "FFRIM Headquarters, Nouakchott, Mauritania", rights: "All rights reserved.",
    marquee: ["Mourabitounes", "Super D1", "AFCON 2027", "Nouakchott", "United behind our colours"],
    heroKicker: "Official website", coach: "Head coach",
    projTitle: "FFRIM projects", projDesc: "Infrastructure, youth development and education: the projects building the future of Mauritanian football, with FIFA's support.", projNav: "Projects",
  },
};

const LOCALES = { fr: "fr-FR", ar: "ar-MR", en: "en-GB" };
const LangCtx = createContext(null);

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem("ffrim_lang") || "fr");
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    localStorage.setItem("ffrim_lang", lang);
  }, [lang]);
  const pick = useCallback((obj) => (obj ? obj[lang] || obj.fr || "" : ""), [lang]);
  const fmtDate = useCallback((iso, opts = { day: "2-digit", month: "short", year: "numeric" }) => {
    const d = new Date(`${iso}T12:00:00`);
    return isNaN(d) ? iso : d.toLocaleDateString(LOCALES[lang], opts);
  }, [lang]);
  return <LangCtx.Provider value={{ lang, setLang, t: DICT[lang], pick, fmtDate }}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);
