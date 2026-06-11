import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import PageTransition from "../components/PageTransition";
import Pill from "../components/Pill";
import { getProjectBySlug } from "../data/projects";
import {
  ArrowLeft,
  ArrowUpRight,
  Github,
  Play,
  X,
  CheckCircle2,
  Lock,
} from "lucide-react";
import { useState, useEffect, useMemo, useRef } from "react";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = slug ? getProjectBySlug(slug) : undefined;

  const [activeImage, setActiveImage] = useState<string | null>(null);
  const images = useMemo(() => project?.media ?? [], [project]);
  const [isTrainOpen, setIsTrainOpen] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [dragLimit, setDragLimit] = useState(0);

  useEffect(() => {
    if (!isTrainOpen) return;
    const t = setTimeout(() => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;
      setDragLimit(Math.max(0, track.scrollWidth - viewport.clientWidth));
    }, 0);
    return () => clearTimeout(t);
  }, [isTrainOpen, images.length]);

  if (!project) {
    return (
      <div className="min-h-screen bg-base text-slate-300">
        <Navbar />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-slate-400">Project not found.</p>
          <Link
            to="/#projects"
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 hover:border-accent/40 hover:text-white transition"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
        </div>
      </div>
    );
  }

  const hasMedia = images.length > 0;

  return (
    <div className="min-h-screen bg-base text-slate-300">
      <Navbar />
      <PageTransition>
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-96 grid-bg" />
          <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[36rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />

          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <Link
              to="/#projects"
              className="inline-flex items-center gap-2 font-mono text-sm text-slate-400 hover:text-accent transition"
            >
              <ArrowLeft className="h-4 w-4" /> cd ../projects
            </Link>

            <div
              className={
                "mt-8 grid gap-8 items-start " +
                (hasMedia ? "lg:grid-cols-2" : "max-w-3xl")
              }
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  {project.timeline ? (
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-xs text-slate-400">
                      {project.timeline}
                    </span>
                  ) : null}
                  <p className="font-mono text-xs text-accent">
                    {project.tagline}
                  </p>
                </div>
                <h1 className="mt-3 font-display text-3xl sm:text-4xl font-bold text-white">
                  {project.name}
                </h1>
                <p className="mt-4 leading-relaxed text-slate-400">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <Pill key={s}>{s}</Pill>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-slate-200 hover:border-accent/40 hover:text-white transition active:scale-[0.98]"
                    >
                      <Github className="h-4 w-4" /> View source
                    </a>
                  ) : null}
                  {project.liveUrl && project.liveUrl !== "#" ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-medium text-[#04211c] hover:brightness-110 transition active:scale-[0.98]"
                    >
                      Live demo <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                  {project.note ? (
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-500">
                      <Lock className="h-3.5 w-3.5" /> {project.note}
                    </span>
                  ) : null}
                </div>

                {project.highlights?.length ? (
                  <div className="card mt-8 p-6">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Highlights
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex gap-2.5 text-sm leading-relaxed text-slate-400"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent/70" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                <div className="mt-6 grid gap-4">
                  {project.sections?.map((sec) => (
                    <motion.div
                      key={sec.title}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-15%" }}
                      className="card p-6"
                    >
                      <h3 className="font-display text-lg font-semibold text-white">
                        {sec.title}
                      </h3>
                      <ul className="mt-3 list-disc pl-5 space-y-2 text-sm leading-relaxed text-slate-400 marker:text-accent/60">
                        {sec.body.map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              {hasMedia ? (
                <div className="card p-5 lg:sticky lg:top-24">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Screenshots
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsTrainOpen(true)}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm hover:border-accent/40 hover:text-white transition active:scale-[0.98]"
                    >
                      <Play className="h-4 w-4 text-accent" />
                      Slideshow
                    </button>
                  </div>

                  <div className="mt-4 grid sm:grid-cols-2 gap-3">
                    {images.map((m) => (
                      <motion.div
                        key={m.src}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden rounded-xl border border-white/10 bg-base/40"
                      >
                        <img
                          src={m.src}
                          alt={m.alt}
                          onClick={() => setActiveImage(m.src)}
                          className="h-44 w-full cursor-zoom-in object-cover object-top hover:scale-[1.03] transition duration-300"
                          loading="lazy"
                          onError={(e) => {
                            const el = e.currentTarget;
                            el.style.display = "none";
                            const parent = el.parentElement;
                            if (parent) {
                              parent.innerHTML =
                                '<div class="p-4 text-sm text-slate-500">Add image: <span class="text-white">' +
                                m.src +
                                "</span></div>";
                            }
                          }}
                        />
                      </motion.div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>

            {/* lightbox */}
            <AnimatePresence>
              {activeImage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur flex items-center justify-center"
                  onClick={() => setActiveImage(null)}
                >
                  <motion.div
                    initial={{ scale: 0.92 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.92 }}
                    transition={{ type: "spring", stiffness: 140 }}
                    className="relative max-w-5xl w-full px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      onClick={() => setActiveImage(null)}
                      className="absolute -top-10 right-4 text-white hover:text-accent transition"
                      aria-label="Close"
                    >
                      <X size={28} />
                    </button>
                    <img
                      src={activeImage}
                      alt="Zoomed screenshot"
                      className="w-full max-h-[85vh] object-contain rounded-xl"
                    />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* slideshow train */}
            <AnimatePresence>
              {isTrainOpen && images.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-50 bg-black/85 backdrop-blur flex items-center justify-center"
                  onClick={() => setIsTrainOpen(false)}
                >
                  <motion.div
                    initial={{ y: 18, opacity: 0, scale: 0.98 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ y: 18, opacity: 0, scale: 0.98 }}
                    transition={{ type: "spring", stiffness: 140, damping: 18 }}
                    className="relative w-full max-w-6xl px-4"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="font-mono text-sm text-slate-400">
                        drag to explore →
                      </div>
                      <button
                        onClick={() => setIsTrainOpen(false)}
                        className="rounded-xl border border-white/10 bg-white/[0.04] p-2 hover:border-accent/40 hover:text-white transition"
                        aria-label="Close slideshow"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </div>

                    <div
                      ref={viewportRef}
                      className="rounded-2xl border border-white/10 bg-surface/80 overflow-hidden"
                    >
                      <motion.div
                        ref={trackRef}
                        className="flex gap-4 p-4 cursor-grab active:cursor-grabbing"
                        drag="x"
                        dragConstraints={{ left: -dragLimit, right: 0 }}
                        dragElastic={0.08}
                        whileTap={{ scale: 0.995 }}
                      >
                        {images.map((m) => (
                          <div
                            key={m.src}
                            className="group relative shrink-0 w-[70vw] sm:w-[420px] md:w-[520px] lg:w-[560px]"
                          >
                            <div className="rounded-xl overflow-hidden border border-white/10 bg-black/30">
                              <img
                                src={m.src}
                                alt={m.alt}
                                className="h-[52vh] sm:h-[56vh] w-full object-contain bg-black/20"
                                draggable={false}
                              />
                            </div>
                            <p className="mt-2 font-mono text-xs text-slate-500">
                              {m.alt}
                            </p>
                          </div>
                        ))}
                      </motion.div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </PageTransition>
    </div>
  );
}
