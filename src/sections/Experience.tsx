import { motion } from "framer-motion";
import Section from "../components/Section";
import Pill from "../components/Pill";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I’ve worked" title="Experience">
      <div className="grid gap-5">
        {experience.map((job) => (
          <motion.div
            key={job.role + job.company}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-20%" }}
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
              <div>
                <h3 className="text-lg font-semibold">{job.role}</h3>
                <p className="text-white/70">
                  {job.company}
                  {job.location ? ` • ${job.location}` : ""}
                </p>
              </div>
              <p className="text-sm text-white/60">{job.date}</p>
            </div>

            <ul className="mt-5 space-y-2 text-white/75 list-disc pl-5">
              {job.points.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>

            {job.tags?.length ? (
              <div className="mt-5 flex flex-wrap gap-2">
                {job.tags.map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
            ) : null}
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
