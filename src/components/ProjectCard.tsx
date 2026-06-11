import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Github, FolderGit2, Lock } from "lucide-react";
import Pill from "./Pill";
import type { ProjectItem } from "../types/portfolio";

export default function ProjectCard({
  project,
  featured = false,
}: {
  project: ProjectItem;
  featured?: boolean;
}) {
  const cover = project.media?.[0]?.src;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.45 }}
      className={
        "card group relative overflow-hidden " +
        (featured ? "md:col-span-2" : "")
      }
    >
      <Link
        to={`/projects/${project.slug}`}
        className={
          "flex h-full flex-col " + (featured ? "md:flex-row" : "")
        }
      >
        {/* cover image / placeholder */}
        <div
          className={
            "relative shrink-0 overflow-hidden " +
            (featured
              ? "md:w-[46%] h-52 md:h-auto md:min-h-[280px]"
              : "h-44")
          }
        >
          {cover ? (
            <img
              src={cover}
              alt={project.media?.[0]?.alt ?? project.name}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-accent/15 via-elevated to-accent-indigo/15">
              <FolderGit2 className="h-12 w-12 text-accent/60" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-60" />
          {project.timeline ? (
            <span className="absolute top-3 left-3 rounded-md border border-white/10 bg-base/70 px-2 py-0.5 font-mono text-[11px] text-slate-300 backdrop-blur">
              {project.timeline}
            </span>
          ) : null}
        </div>

        {/* body */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-white group-hover:text-accent transition">
                {project.name}
              </h3>
              <p className="mt-1 text-xs font-mono text-slate-400">
                {project.tagline}
              </p>
            </div>
            <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </div>

          <p
            className={
              "mt-3 text-sm leading-relaxed text-slate-400 " +
              (featured ? "" : "line-clamp-3")
            }
          >
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.slice(0, featured ? 7 : 4).map((s) => (
              <Pill key={s}>{s}</Pill>
            ))}
            {project.stack.length > (featured ? 7 : 4) ? (
              <Pill>+{project.stack.length - (featured ? 7 : 4)}</Pill>
            ) : null}
          </div>

          <div className="mt-auto pt-4 flex items-center gap-3 text-xs text-slate-400">
            {project.repoUrl ? (
              <span className="inline-flex items-center gap-1.5">
                <Github className="h-3.5 w-3.5" /> Source available
              </span>
            ) : project.note ? (
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" /> {project.note}
              </span>
            ) : null}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
