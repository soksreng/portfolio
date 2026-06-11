import { motion } from "framer-motion";
import {
  Code2,
  Layers,
  Database,
  Sparkles,
  LifeBuoy,
  Briefcase,
  Wrench,
} from "lucide-react";
import Section from "../components/Section";
import Pill from "../components/Pill";
import { skillGroups } from "../data/profile";
import type { SkillGroup } from "../types/portfolio";

const icons: Record<SkillGroup["icon"], typeof Code2> = {
  code: Code2,
  layers: Layers,
  database: Database,
  sparkles: Sparkles,
  lifebuoy: LifeBuoy,
  briefcase: Briefcase,
  wrench: Wrench,
};

export default function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      eyebrow="The tools I reach for — from code to ops."
      title="Skills"
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon];
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="card p-5"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display font-semibold text-white">
                  {group.title}
                </h3>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.skills.map((s) => (
                  <Pill key={s}>{s}</Pill>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
