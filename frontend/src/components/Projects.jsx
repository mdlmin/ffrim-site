import { motion } from "framer-motion";
import { Building2, GraduationCap, LayoutGrid, School, MonitorPlay } from "lucide-react";
import { useLang } from "../lib/i18n";
import { Reveal, SectionHead } from "./Reveal";
import { imagePath } from "../lib/assetPath";

const L = (fr, ar, en) => ({ fr, ar, en });

const PROJECTS = [
  { icon: Building2, img: imagePath("project-admin-inauguration.jpg"), big: true, tag: L("Infrastructures · FIFA Forward", "البنية التحتية · فيفا فوروارد", "Infrastructure · FIFA Forward"),
    title: L("Extension du bloc administratif", "توسعة المبنى الإداري", "Administrative block extension"),
    text: L("Inauguré en 2023, le nouvel étage ajoute des bureaux et une salle de réunion équipée pour accueillir des rencontres de la FFRIM, de la CAF et de la FIFA.",
      "أُضيف طابق جديد افتُتح عام 2023، يضم مكاتب وقاعة اجتماعات مجهزة لاستضافة لقاءات الاتحاد والاتحاد الإفريقي والفيفا.",
      "Inaugurated in 2023, the new floor adds offices and a meeting room equipped to host FFRIM, CAF and FIFA meetings."),
    stat: "2023" },
  { icon: GraduationCap, img: imagePath("a247.jpg"), tag: L("Formation des jeunes · 13–17 ans", "تكوين الشباب · 13–17 سنة", "Youth development · ages 13–17"),
    title: L("Extension de l’Académie nationale", "توسعة الأكاديمية الوطنية", "National Academy expansion"),
    text: L("L’Académie accompagne les jeunes de 13 à 17 ans en internat, avec formation sportive, scolarité, restaurant et trois terrains synthétiques.",
      "تستقبل الأكاديمية لاعبين من 13 إلى 17 سنة بنظام داخلي، مع تكوين رياضي ودراسة ومطعم وثلاثة ملاعب اصطناعية.",
      "The Academy supports players aged 13–17 through boarding, football training, schooling, a dining facility and three synthetic pitches."),
    stat: "13–17" },
  { icon: MonitorPlay, img: imagePath("ffrim-tv.jpg"), tag: L("Audiovisuel · FIFA Forward", "الإعلام السمعي البصري · فيفا فوروارد", "Audiovisual · FIFA Forward"),
    title: L("FFRIM TV : la chaîne Arriadiya MR", "FFRIM TV: قناة الرياضية MR", "FFRIM TV: Arriadiya MR"),
    text: L("Le bloc de production audiovisuelle inauguré en 2023 abrite la chaîne Arriadiya MR. Il comprend des bureaux, des salles de montage et un studio destiné à la retransmission d’événements sportifs.",
      "يضم مبنى الإنتاج السمعي البصري، الذي افتُتح عام 2023، قناة الرياضية MR ومكاتب وقاعات للمونتاج واستوديو لبث الفعاليات الرياضية.",
      "The audiovisual production block, inaugurated in 2023, houses Arriadiya MR, with offices, editing rooms and a studio for broadcasting sports events."),
    stat: "TV" },
  { icon: LayoutGrid, img: imagePath("project-nouadhibou-pitch.jpg"), tag: L("Régions", "الجهات", "Regions"),
    title: L("Pelouse synthétique à Nouadhibou", "عشب اصطناعي في نواذيبو", "Synthetic pitch in Nouadhibou"),
    text: L("Installation d’une nouvelle pelouse synthétique au Stade municipal de Nouadhibou grâce au programme FIFA Forward.",
      "تركيب عشب اصطناعي جديد في الملعب البلدي بنواذيبو بفضل برنامج فيفا فوروارد.",
      "A new synthetic pitch at Nouadhibou Municipal Stadium, funded through FIFA Forward."),
    stat: "NDB" },
  { icon: School, img: imagePath("project-football-for-schools.jpg"), tag: L("Éducation", "التعليم", "Education"),
    title: L("Football for Schools", "كرة القدم في المدارس", "Football for Schools"),
    text: L("Premier pays africain à lancer le programme FIFA Football for Schools (mars 2022) pour amener le football dans les écoles.",
      "أول بلد إفريقي يطلق برنامج فيفا لكرة القدم في المدارس (مارس 2022).",
      "The first African country to launch FIFA Football for Schools (March 2022), bringing football into classrooms."),
    stat: "2022" },
  { icon: Building2, img: imagePath("centre-medico-sportif.jpg"), tag: L("Santé · FIFA Forward", "الصحة · فيفا فوروارد", "Healthcare · FIFA Forward"),
    title: L("Centre médico-sportif de la FFRIM", "المركز الطبي الرياضي للاتحادية", "FFRIM sports medicine centre"),
    text: L("Présenté comme le premier centre de ce type dans la sous-région pour une fédération de football, il contribue aux soins et à la prévention des blessures sportives.",
      "يُعدّ، وفق الاتحادية، أول مركز من نوعه في المنطقة لدى اتحاد كرة قدم، ويساهم في علاج الإصابات الرياضية والوقاية منها.",
      "Described by the FFRIM as the first centre of its kind in the sub-region for a football federation, it supports the treatment and prevention of sports injuries."),
    stat: "2023" },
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
          <div className="text-sm font-semibold uppercase tracking-widest text-[var(--gold)]">{pick(p.tag)}</div>
          <h3 className={`mt-2 font-display font-extrabold leading-tight ${p.big ? "text-4xl md:text-5xl" : "text-2xl md:text-3xl"}`}>{pick(p.title)}</h3>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-white/85 md:text-lg">{pick(p.text)}</p>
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
