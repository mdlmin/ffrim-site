import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "", y = 28 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHead = ({ index, title, action, id }) => (
  <Reveal className="mb-10 flex items-end justify-between gap-6 border-b border-white/10 pb-5">
    <div className="flex items-baseline gap-4">
      <span className="font-mono-x text-xs text-[var(--gold)]">{index}</span>
      <h2 data-testid={`${id}-title`} className="font-display text-3xl font-extrabold uppercase tracking-tight sm:text-4xl lg:text-5xl">
        {title}
      </h2>
    </div>
    {action}
  </Reveal>
);
