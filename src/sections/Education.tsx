import { motion } from "framer-motion";
import { GraduationCap, MapPin, Calendar } from "lucide-react";
import Section from "../components/Section";
import Pill from "../components/Pill";
import { education } from "../data/profile";

export default function Education() {
  return (
    <Section
      id="education"
      index="04"
      eyebrow="Where I studied computer science."
      title="Education"
    >
      <div className="grid gap-5">
        {education.map((ed) => (
          <motion.div
            key={ed.school}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.45 }}
            className="card flex flex-col gap-5 p-6 sm:flex-row sm:items-start sm:p-8"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
              <GraduationCap className="h-6 w-6" />
            </span>

            <div className="flex-1">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {ed.school}
                  </h3>
                  <p className="mt-0.5 text-slate-300">{ed.degree}</p>
                </div>
                {ed.gpa ? (
                  <span className="shrink-0 self-start rounded-lg border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-sm text-accent">
                    GPA {ed.gpa}
                  </span>
                ) : null}
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" /> {ed.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" /> {ed.date}
                </span>
              </div>

              <p className="mt-4 text-sm text-slate-400">Relevant coursework</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {ed.coursework.map((c) => (
                  <Pill key={c}>{c}</Pill>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
