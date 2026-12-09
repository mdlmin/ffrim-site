import { imagePath } from "../lib/assetPath";

export const SOCIALS = [
  { key: "facebook", href: "https://www.facebook.com/ffrim/" },
  { key: "twitter", href: "https://twitter.com/ffrim" },
  { key: "instagram", href: "https://www.instagram.com/ffrim/" },
  { key: "youtube", href: "https://www.youtube.com/channel/UCSntVooQD3Agoz7Xf1BF55w" },
  { key: "linkedin", href: "https://fr.linkedin.com/company/ffrim" },
];

export const PHOTOS = [
  { img: imagePath("uploads/photo-selection-16000.jpg"), title: "Mourabitounes · L’équipe nationale", href: "https://www.instagram.com/ffrim/" },
  { img: imagePath("uploads/photo-ndb.jpg"), title: "Mauritanie · Équipe nationale", href: "https://www.instagram.com/ffrim/" },
  { img: imagePath("uploads/photo-selection-2022.webp"), title: "Mourabitounes · Image historique", href: "https://www.instagram.com/ffrim/" },
  { img: imagePath("ig-DgalrJsIcOL.jpg"), title: "Beach soccer · Mauritanie 4-2 Malawi", href: "https://www.instagram.com/p/DgalrJsIcOL/" },
];

export const VIDEOS = [
  { id: "uH_hd5h8WiA", title: "Super D1 · J8 · Nouakchott King's 1-0 ASC Police" },
  { id: "2ggDaeJHFH0", title: "Super D1 · J8 · Chemal FC 2-2 Kaédi FC" },
  { id: "vx3a8bbA4Rk", title: "Premier entraînement des Mourabitounes au stage de Casablanca" },
];

export const DOCUMENTS = [
  { title: "Rapport d'activité 2025", date: "2026-08-24", img: imagePath("doc-rapport.jpg"), href: "https://ffrim.org/storage/documents/RAPPORT%20FFRIM%202025.pdf" },
];

export const PARTNERS = [
  { name: "UNICEF Mauritanie", logo: imagePath("p-unicef.png"), href: "https://www.facebook.com/unicefmauritanie/" },
  { name: "AB Sport", logo: imagePath("p-absport.png"), href: "https://absportpro.com/" },
];

export const LINKS = [
  { name: "FIFA", href: "https://www.fifa.com/" },
  { name: "CAF", href: "https://www.cafonline.com/" },
  { name: "UFOA-A", href: "https://www.ufoa-a.org/" },
];

export const STATIC_NEWS = [
  {
    id: "super-d1-j8",
    title: { fr: "Super D1 : l’ASC Police conserve la tête malgré sa défaite", ar: "الدوري الممتاز: الشرطة تواصل الصدارة رغم الخسارة", en: "Super D1: ASC Police stay top despite defeat" },
    excerpt: { fr: "Malgré sa première défaite face à Nouakchott King’s, l’ASC Police reste leader avec 17 points.", ar: "رغم خسارتها الأولى أمام كينغز، يبقى نادي الشرطة في الصدارة برصيد 17 نقطة.", en: "Despite their first defeat to Nouakchott King’s, ASC Police remain top on 17 points." },
    body: { fr: "La huitième journée a redistribué certaines cartes sans changement en tête du championnat.", ar: "أعادت الجولة الثامنة ترتيب بعض المراكز دون تغيير في الصدارة.", en: "Matchday eight reshuffled the table without changing the championship leader." },
    category: { fr: "Super D1", ar: "الدوري الممتاز", en: "Super D1" },
    image: imagePath("n-superd1.jpg"),
    date: "2026-12-06",
    featured: true,
  },
  {
    id: "esperance-nouadhibou",
    title: { fr: "L’Espérance de Tunis s’impose 3-1 face au FC Nouadhibou", ar: "الترجي التونسي يفوز على نواذيبو 3-1", en: "Espérance de Tunis beat FC Nouadhibou 3-1" },
    excerpt: { fr: "Le FC Nouadhibou s’incline face à l’Espérance de Tunis lors de la Ligue des champions CAF.", ar: "يخسر نادي نواذيبو أمام الترجي التونسي في دوري أبطال إفريقيا.", en: "FC Nouadhibou lose to Espérance de Tunis in the CAF Champions League." },
    body: { fr: "L’Espérance sportive de Tunis a battu le FC Nouadhibou (3-1) au stade olympique de Nouakchott.", ar: "فاز الترجي الرياضي التونسي على نادي نواذيبو 3-1 بالملعب الأولمبي بنواكشوط.", en: "Espérance Sportive de Tunis beat FC Nouadhibou 3-1 at Nouakchott Olympic Stadium." },
    category: { fr: "Compétitions CAF", ar: "مسابقات الكاف", en: "CAF competitions" },
    image: imagePath("n-fcn2.jpg"),
    date: "2026-12-06",
    featured: true,
  },
  {
    id: "belkheir-top-scorer",
    title: { fr: "Cheikh Belkheir sacré meilleur buteur de la CAN Beach Soccer", ar: "الشيخ بلخير هدافا لكأس أمم إفريقيا للكرة الشاطئية", en: "Cheikh Belkheir finishes as beach soccer AFCON top scorer" },
    excerpt: { fr: "Le joueur mauritanien termine en tête du classement des buteurs avec 13 réalisations.", ar: "يتصدر اللاعب الموريتاني ترتيب الهدافين بـ13 هدفا.", en: "The Mauritanian player finishes top of the scoring chart with 13 goals." },
    body: { fr: "Cheikh Belkheir remporte le Soulier d’or de la CAN Beach Soccer 2026 disputée au Sénégal.", ar: "يحصد الشيخ بلخير الحذاء الذهبي لكأس أمم إفريقيا للكرة الشاطئية 2026 في السنغال.", en: "Cheikh Belkheir wins the Golden Boot at the 2026 Beach Soccer AFCON in Senegal." },
    category: { fr: "Beach soccer", ar: "كرة القدم الشاطئية", en: "Beach soccer" },
    image: imagePath("n-belkheir.jpg"),
    date: "2026-12-07",
    featured: true,
  },
];

export const STATIC_MATCHES = [
  { id: "match-1", home: "Mauritanie", away: "Centrafrique", home_logo: imagePath("t-mau.png"), away_logo: imagePath("t-caf.png"), home_score: null, away_score: null, date: "2027-03-24", time: "", competition: "Q CAN 2027", venue: "", status: "upcoming" },
  { id: "match-2", home: "Mauritanie", away: "Bénin", home_logo: imagePath("t-mau.png"), away_logo: imagePath("t-ben.png"), home_score: null, away_score: null, date: "2027-03-28", time: "", competition: "Q CAN 2027", venue: "", status: "upcoming" },
  { id: "d1-j8-1", home: "Nouakchott King’s", away: "ASC Police", home_logo: imagePath("t-kings.png"), away_logo: imagePath("t-police.png"), home_score: 1, away_score: 0, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Nouakchott", status: "finished" },
  { id: "d1-j8-2", home: "ASC Pompier", away: "ASC Gendrim", home_logo: imagePath("t-pompiers.png"), away_logo: imagePath("t-gendrim.jpg"), home_score: 1, away_score: 0, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Nouakchott", status: "finished" },
  { id: "d1-j8-3", home: "FC Nzidane Atar", away: "ASC SNIM", home_logo: imagePath("t-nzidane.png"), away_logo: imagePath("t-snim.png"), home_score: 0, away_score: 5, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Atar", status: "finished" },
  { id: "d1-j8-4", home: "Chemal FC", away: "Kaédi FC", home_logo: imagePath("t-chemal.png"), away_logo: imagePath("t-kaedi.png"), home_score: 2, away_score: 2, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Nouakchott", status: "finished" },
  { id: "d1-j8-5", home: "AS Douanes", away: "FC Tevragh Zeina", home_logo: imagePath("t-douanes.png"), away_logo: imagePath("t-tevragh.png"), home_score: null, away_score: null, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Match reporté", status: "upcoming" },
  { id: "d1-j8-6", home: "FC Nouadhibou", away: "AS Kedia de Zouérate", home_logo: imagePath("t-nouadhibou.png"), away_logo: imagePath("t-kedia.png"), home_score: null, away_score: null, date: "2026-12-06", time: "", competition: "Super D1 · J8", venue: "Match reporté", status: "upcoming" },
  { id: "match-benin-mauritanie", home: "Bénin", away: "Mauritanie", home_logo: imagePath("t-ben.png"), away_logo: imagePath("t-mau.png"), home_score: 2, away_score: 1, date: "2026-09-29", time: "", competition: "Q CAN 2027", venue: "Stade Alassane Ouattara, Abidjan", status: "finished" },
  { id: "match-mauritanie-centrafrique", home: "Mauritanie", away: "Centrafrique", home_logo: imagePath("t-mau.png"), away_logo: imagePath("t-caf.png"), home_score: 3, away_score: 1, date: "2026-09-24", time: "", competition: "Q CAN 2027", venue: "Stade Larbi Zaouli, Casablanca", status: "finished" },
  { id: "match-mauritanie-niger", home: "Mauritanie", away: "Niger", home_logo: imagePath("t-mau.png"), away_logo: imagePath("t-ner.png"), home_score: 1, away_score: 0, date: "2026-06-08", time: "", competition: "Match amical", venue: "Stade Père Jégo, Casablanca", status: "finished" },
  { id: "match-angola-mauritanie", home: "Angola", away: "Mauritanie", home_logo: imagePath("t-ang.png"), away_logo: imagePath("t-mau.png"), home_score: 1, away_score: 1, date: "2026-06-05", time: "", competition: "Match amical", venue: "Stade Larbi Zaouli, Casablanca", status: "finished" },
  { id: "match-argentine-mauritanie", home: "Argentine", away: "Mauritanie", home_logo: imagePath("t-arg.png"), away_logo: imagePath("t-mau.png"), home_score: 2, away_score: 1, date: "2026-03-27", time: "", competition: "Match amical", venue: "La Bombonera, Buenos Aires", status: "finished" },
  { id: "match-3", home: "Mauritanie", away: "Burkina Faso", home_logo: imagePath("t-mau.png"), away_logo: imagePath("t-bfa.png"), home_score: 1, away_score: 3, date: "2026-11-17", time: "", competition: "Q CAN 2027", venue: "Stade olympique, Nouakchott", status: "finished" },
  { id: "match-4", home: "Burkina Faso", away: "Mauritanie", home_logo: imagePath("t-bfa.png"), away_logo: imagePath("t-mau.png"), home_score: 1, away_score: 0, date: "2026-11-13", time: "", competition: "Q CAN 2027", venue: "Stade du 4-Août, Ouagadougou", status: "finished" },
];

export const STATIC_STANDINGS = [{
  key: "superd1",
  name: "Super D1 2026-27",
  logo: imagePath("superd1.png"),
  rows: [
    { team: "ASC Police", logo: imagePath("t-police.png"), pts: 17, played: null, diff: 8 },
    { team: "AS Pompier", logo: imagePath("t-pompiers.png"), pts: 17, played: null, diff: 7 },
    { team: "FC Nzidane Atar", logo: imagePath("t-nzidane.png"), pts: 13, played: null, diff: null },
    { team: "ASC Gendrim", logo: imagePath("t-gendrim.jpg"), pts: 11, played: null, diff: null },
    { team: "Nouakchott King’s", logo: imagePath("t-kings.png"), pts: 10, played: null, diff: null },
    { team: "AS Douanes", logo: imagePath("t-douanes.png"), pts: 9, played: null, diff: null },
    { team: "FC Nouadhibou", logo: imagePath("t-nouadhibou.png"), pts: 9, played: null, diff: null },
    { team: "Chemal FC", logo: imagePath("t-chemal.png"), pts: 9, played: 7, diff: null },
    { team: "FC Tevragh Zeina", logo: imagePath("t-tevragh.png"), pts: 8, played: null, diff: null },
    { team: "ASC SNIM", logo: imagePath("t-snim.png"), pts: 6, played: null, diff: null },
    { team: "Nouakchott Académie", logo: imagePath("t-nktt.png"), pts: 6, played: null, diff: null },
    { team: "Kaédi FC", logo: imagePath("t-kaedi.png"), pts: 5, played: null, diff: null },
    { team: "AS Kedia de Zouérate", logo: imagePath("t-kedia.png"), pts: 5, played: null, diff: null },
    { team: "AS Armée", logo: imagePath("t-armee.png"), pts: 3, played: 8, diff: null },
  ],
}];
