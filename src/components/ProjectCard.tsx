import { AnimatePresence, motion } from "framer-motion";
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import Pill from "./Pill";
import type { ProjectItem } from "../types/portfolio";

export default function ProjectCard({ project }: { project: ProjectItem }) {
  const [showPreview, setShowPreview] = useState(false);
  const previewSrc = project.media?.[0]?.src; // first screenshot as preview
  const buttonRef = useRef<HTMLAnchorElement | null>(null);
  const [side, setSide] = useState<"left" | "right">("right");

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.25 }}
      className="group relative rounded-3xl border border-white/10 bg-white/5 p-6 "
    >
      {/* hover glow */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-300">
        <div className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative">
        <p className="text-xs text-white/60">{project.tagline}</p>
        <h3 className="mt-2 text-lg font-semibold tracking-tight">
          {project.name}
        </h3>
        <p className="mt-2 text-sm text-white/70">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((s) => (
            <Pill key={s}>{s}</Pill>
          ))}
          {project.stack.length > 4 ? (
            <Pill>+{project.stack.length - 4}</Pill>
          ) : null}
        </div>

        <div className="mt-5 flex items-center gap-2">
          <div className="relative">
            <Link
              ref={buttonRef}
              to={`/projects/${project.slug}`}
              onMouseEnter={() => {
                if (!buttonRef.current) return;

                const rect = buttonRef.current.getBoundingClientRect();
                const previewWidth = 420; // match your lg preview width
                const spaceRight = window.innerWidth - rect.right;

                setSide(spaceRight < previewWidth + 24 ? "left" : "right");
                setShowPreview(true);
              }}
              onMouseLeave={() => setShowPreview(false)}
              onFocus={() => setShowPreview(true)}
              onBlur={() => setShowPreview(false)}
              className="inline-flex items-center gap-2 rounded-2xl bg-white text-[#0b0f17] px-3 py-2 text-sm font-medium hover:opacity-90 transition active:scale-[0.98]"
            >
              View details <ArrowUpRight className="h-4 w-4" />
            </Link>

            <AnimatePresence>
              {showPreview && previewSrc && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 240, damping: 18 }}
                  className={`
  pointer-events-none absolute z-30 top-1/2 -translate-y-1/2
  ${side === "right" ? "left-full ml-6" : "right-full mr-6"}
  w-[280px] sm:w-[340px] lg:w-[420px]
`}
                >
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative w-full rounded-3xl border border-white/10 bg-white/5 backdrop-blur shadow-[0_25px_80px_rgba(0,0,0,0.55)] overflow-hidden"
                  >
                    <motion.div
                      aria-hidden
                      className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-white/10 blur-3xl"
                      animate={{ opacity: [0.35, 0.7, 0.35] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    <motion.img
                      src={previewSrc}
                      alt={`${project.name} screenshot`}
                      className="h-[160px] sm:h-[200px] xl:h-[240px] w-full object-cover"
                      draggable={false}
                      initial={{ scale: 1.04 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    <div className="absolute inset-0 ring-1 ring-white/10 rounded-3xl pointer-events-none" />

                    <motion.div
                      aria-hidden
                      className="absolute inset-y-0 -left-1/3 w-1/3 bg-white/10 rotate-12 blur-xl"
                      animate={{ x: ["-60%", "220%"] }}
                      transition={{ duration: 1.6, ease: "easeInOut" }}
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target={project.liveUrl === "#" ? undefined : "_blank"}
              rel={project.liveUrl === "#" ? undefined : "noreferrer"}
              className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10 transition active:scale-[0.98]"
            >
              Live <ArrowUpRight className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
