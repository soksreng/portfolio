import type { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id: string;
  eyebrow?: string;
  title: string;
  children: ReactNode;
};

export default function Section({
  id,
  eyebrow,
  title,
  children,
}: SectionProps) {
  return (
    <section id={id} className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
        {eyebrow ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 0.5 }}
            className="text-xs sm:text-sm tracking-widest uppercase text-white/60"
          >
            {eyebrow}
          </motion.p>
        ) : null}

        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 0.55, delay: 0.05 }}
          className="mt-2 text-2xl sm:text-3xl font-semibold text-white"
        >
          {title}
        </motion.h2>

        <div className="mt-8">{children}</div>
      </div>
    </section>
  );
}
