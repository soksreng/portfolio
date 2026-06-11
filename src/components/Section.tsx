import type { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  index: string; // "01", "02", ...
  eyebrow?: string;
  title: string;
  children: ReactNode;
};

export default function Section({
  id,
  index,
  eyebrow,
  title,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 0.55 }}
        >
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm text-accent">{index}.</span>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              {title}
            </h2>
            <span className="hidden sm:block h-px flex-1 max-w-xs bg-gradient-to-r from-white/15 to-transparent" />
          </div>
          {eyebrow ? (
            <p className="mt-2 pl-8 text-sm text-slate-400">{eyebrow}</p>
          ) : null}
        </motion.div>

        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
