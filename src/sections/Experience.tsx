import { motion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import Section from "../components/Section";
import Pill from "../components/Pill";
import { experience } from "../data/experience";

export default function Experience() {
  return (
    <Section
      id="experience"
      index="01"
      eyebrow="Where I've worked, and what I shipped there."
      title="Experience"
    >
      <div className="relative pl-6 sm:pl-8">
        {/* timeline rail */}
        <span className="absolute left-[7px] sm:left-[11px] top-2 bottom-2 w-px bg-gradient-to-b from-accent/60 via-white/15 to-transparent" />

        <div className="grid gap-10">
          {experience.map((job, i) => (
            <motion.article
              key={job.role + job.company}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative"
            >
              {/* timeline dot */}
              <span
                className={
                  "absolute -left-6 sm:-left-8 top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border-2 " +
                  (job.current
                    ? "border-accent bg-accent/20"
                    : "border-slate-600 bg-base")
                }
              >
                {job.current ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                ) : null}
              </span>

              <div className="card p-6 sm:p-8">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {job.role}{" "}
                      <span className="text-accent">@ {job.company}</span>
                    </h3>
                    <p className="mt-1 flex items-center gap-3 text-sm text-slate-400">
                      {job.location ? (
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" /> {job.location}
                        </span>
                      ) : null}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-xs text-slate-400">
                    {job.date}
                    {job.current ? (
                      <span className="ml-2 rounded-md border border-accent/30 bg-accent/10 px-1.5 py-0.5 text-accent">
                        current
                      </span>
                    ) : null}
                  </p>
                </div>

                <ul className="mt-5 space-y-3">
                  {job.points.map((p) => (
                    <li key={p} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                      <Briefcase className="mt-1 h-3.5 w-3.5 shrink-0 text-accent/60" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>

                {job.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {job.tags.map((t) => (
                      <Pill key={t}>{t}</Pill>
                    ))}
                  </div>
                ) : null}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  );
}
