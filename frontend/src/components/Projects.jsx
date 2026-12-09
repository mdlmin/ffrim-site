import { motion } from "framer-motion";
import { Building2, GraduationCap, Landmark, LayoutGrid, School, MonitorPlay } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal, SectionHead } from "./Reveal";
import { imagePath } from "../lib/assetPath";

const L = (fr, ar, en) => ({ fr, ar, en });

const PROJECTS = [
  { icon: Building2, img: imagePath("photo-president.jpg"), big: true, tag: L("Infrastructures · FIFA Forward", "البنية التحتية · فيفا فوروارد", "Infrastructure · FIFA Forward"),
    title: L("Extension du Stade Cheikha Ould Boïdiya", "توسعة ملعب الشيخة ولد بيديه", "Cheikha Ould Boïdiya Stadium expansion"),
    text: L("Rénovation et agrandissement du stade de Nouakchott pour doubler sa capacité de 8 000 à 16 000 places : nouvelles tribunes, vestiaires modernisés et espaces médias aux normes FIFA.",
      "تجديد وتوسعة ملعب نواكشوط لمضاعفة طاقته الاستيعابية من 8000 إلى 16000 مقعد: مدرجات جديدة وغرف ملابس حديثة وفضاءات إعلامية وفق معايير الفيفا.",
      "Renovating and expanding the Nouakchott stadium to double capacity from 8,000 to 16,000: new stands, modern dressing rooms and media areas to FIFA standards."),
    stat: "16 000" },
  { icon: GraduationCap, img: imagePath("uploads/photo-selection-2022.webp"), tag: L("Jeunes talents", "المواهب الشابة", "Young talent"),
    title: L("FIFA Talent Academy Mauritanie", "أكاديمية فيفا للمواهب – موريتانيا", "FIFA Talent Academy Mauritania"),
    text: L("Lancée le 25 février 2025, première FIFA Talent Academy ouverte en Afrique : détection, formation et scolarité des jeunes, avec hébergement et centre médico-sportif.",
      "انطلقت في 25 فبراير 2025، وهي أول أكاديمية فيفا للمواهب في إفريقيا: اكتشاف وتكوين وتمدرس الشباب مع إيواء ومركز طبي رياضي.",
      "Launched on 25 February 2025, the first FIFA Talent Academy in Africa: scouting, training and schooling, with lodging and a sports-medicine centre."),
    stat: "2025" },
  { icon: Landmark, img: imagePath("a266.jpg"), tag: L("Siège fédéral", "مقر الاتحاد", "Headquarters"),
    title: L("Modernisation du siège de la FFRIM", "تحديث مقر الاتحاد", "FFRIM headquarters upgrade"),
    text: L("Bloc administratif agrandi, centre de production FFRIM TV, restaurant, boutique et mosquée au siège de Nouakchott.",
      "توسيع المبنى الإداري ومركز إنتاج FFRIM TV ومطعم ومتجر ومسجد في مقر نواكشوط.",
      "Enlarged administrative block, FFRIM TV broadcast centre, restaurant, shop and mosque at the Nouakchott headquarters."),
    stat: "TV" },
  { icon: LayoutGrid, img: imagePath("ig-DgalrJsIcOL.jpg"), tag: L("Régions", "الجهات", "Regions"),
    title: L("Pelouse synthétique à Nouadhibou", "عشب اصطناعي في نواذيبو", "Synthetic pitch in Nouadhibou"),
    text: L("Installation d’une nouvelle pelouse synthétique au Stade municipal de Nouadhibou grâce au programme FIFA Forward.",
      "تركيب عشب اصطناعي جديد في الملعب البلدي بنواذيبو بفضل برنامج فيفا فوروارد.",
      "A new synthetic pitch at Nouadhibou Municipal Stadium, funded through FIFA Forward."),
    stat: "NDB" },
  { icon: School, img: imagePath("ig-DgiTwZEFZc-.jpg"), tag: L("Éducation", "التعليم", "Education"),
    title: L("Football for Schools", "كرة القدم في المدارس", "Football for Schools"),
    text: L("Premier pays africain à lancer le programme FIFA Football for Schools (mars 2022) pour amener le football dans les écoles.",
      "أول بلد إفريقي يطلق برنامج فيفا لكرة القدم في المدارس (مارس 2022).",
      "The first African country to launch FIFA Football for Schools (March 2022), bringing football into classrooms."),
    stat: "2022" },
  { icon: MonitorPlay, img: imagePath("n-fcn2.jpg"), tag: L("Formation", "التكوين", "Training"),
    title: L("Éducation numérique FIFA Foundation", "برنامج التعليم الرقمي لمؤسسة فيفا", "FIFA Foundation Digital Education"),
    text: L("Déploiement du programme d’éducation numérique de la FIFA Foundation au service des jeunes et des éducateurs.",
      "تنفيذ برنامج التعليم الرقمي لمؤسسة فيفا لفائدة الشباب والمؤطرين.",
      "Rolling out the FIFA Foundation Digital Education Programme for young people and educators."),
    stat: "FIFA" },
];

const Card = ({ p, k }) => {
  const { pick } = useLang();
  const Icon = p.icon;
  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.4 }} data-testid={`project-card-${k}`}
      className={`group relative h-full overflow-hidden border border-white/10 bg-[var(--ink-2)] ${p.big ? "min-h-[420px] lg:min-h-[560px]" : "min-h-[300px]"}`}>
      <img src={p.img} alt={pick(p.title)} className="absolute inset-0 h-full w-full object-cover opacity-40 transition-[opacity,transform] duration-700 group-hover:scale-105 group-hover:opacity-55" />
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)] via-[rgba(7,11,9,0.75)] to-[rgba(7,11,9,0.2)]" />
      <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[var(--green)]"><Icon className="h-5 w-5" /></span>
          <span className="font-display text-3xl font-black text-[var(--gold)] md:text-4xl" dir="ltr">{p.stat}</span>
        </div>
        <div className="mt-10">
          <div className="text-xs font-semibold uppercase tracking-widest text-[var(--gold)]">{pick(p.tag)}</div>
          <h3 className={`mt-2 font-display font-extrabold leading-tight ${p.big ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"}`}>{pick(p.title)}</h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/85">{pick(p.text)}</p>
        </div>
      </div>
    </motion.article>
  );
};

export const Projects = () => {
  const { t } = useLang();
  return (
    <section id="projets" className="mx-auto max-w-[1400px] px-5 py-24 md:px-6 md:py-32" data-testid="projects-section">
      <SectionHead index="FIFA" id="projects" title={t.projTitle} />
      <Reveal><p className="-mt-4 mb-10 max-w-2xl text-[var(--mist)]">{t.projDesc}</p></Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2 lg:row-span-2"><Card p={PROJECTS[0]} k={0} /></Reveal>
        {PROJECTS.slice(1, 3).map((p, i) => <Reveal key={i} delay={0.08 * (i + 1)}><Card p={p} k={i + 1} /></Reveal>)}
        {PROJECTS.slice(3).map((p, i) => <Reveal key={i + 3} delay={0.06 * i}><Card p={p} k={i + 3} /></Reveal>)}
      </div>
    </section>
  );
};
