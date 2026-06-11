import { motion } from "framer-motion";
import { Mail, MapPin, ArrowUpRight, ArrowDown } from "lucide-react";
import { profile, stats } from "../data/profile";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.09 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const terminalLines = [
  { key: "name", value: `"Sok Sreng Chan"` },
  { key: "role", value: `"Software Engineer", "Technical Assistant"` },
  { key: "focus", value: `["full-stack", "AI automation", "fintech"]` },
  { key: "stack", value: `["TypeScript", "React", "Python", "Node.js"]` },
  { key: "now", value: `"Technical Assistant @ Brooks Law"` },
  { key: "status", value: `"open to any roles"` },
];

export default function Hero() {
  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden">
      {/* blueprint grid + glow backdrop */}
      <div className="pointer-events-none absolute inset-0 grid-bg" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />
      <div className="pointer-events-none absolute top-1/3 -right-32 h-80 w-80 rounded-full bg-accent-indigo/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-16 pb-14 sm:pt-24 sm:pb-20">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.div
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.07] px-3 py-1.5 text-xs font-mono text-accent"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              open to software engineering roles
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-5 font-display text-4xl sm:text-6xl font-bold tracking-tight text-white"
            >
              Sok Sreng <span className="text-gradient">Chan</span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-4 font-display text-xl sm:text-2xl font-medium text-slate-200"
            >
              {profile.tagline}
            </motion.p>

            <motion.p
              variants={item}
              className="mt-4 max-w-xl leading-relaxed text-slate-400"
            >
              {profile.summary}
            </motion.p>

            <motion.div variants={item} className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 font-medium text-[#04211c] hover:brightness-110 transition active:scale-[0.98]"
              >
                View projects <ArrowDown className="h-4 w-4" />
              </button>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-white hover:border-accent/40 hover:bg-white/[0.07] transition active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" /> Get in touch
              </a>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-slate-500"
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent/70" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-accent transition"
              >
                <Mail className="h-3.5 w-3.5 text-accent/70" />
                {profile.email}
              </a>
            </motion.div>
          </motion.div>

          {/* terminal card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="relative"
          >
            <div className="absolute -inset-4 rounded-3xl bg-accent/5 blur-2xl" />
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#070c16] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.8)]">
              <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.03] px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-slate-500">
                  sokchan@portfolio ~ zsh
                </span>
              </div>
              <div className="p-5 font-mono text-[13px] leading-7">
                <p>
                  <span className="text-accent">$</span>{" "}
                  <span className="text-slate-300">cat profile.json</span>
                </p>
                <p className="text-slate-500">{"{"}</p>
                {terminalLines.map((l, i) => (
                  <motion.p
                    key={l.key}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.12 }}
                    className="pl-5"
                  >
                    <span className="text-accent-cyan">"{l.key}"</span>
                    <span className="text-slate-500">: </span>
                    <span className="text-slate-300">{l.value}</span>
                    {i < terminalLines.length - 1 ? (
                      <span className="text-slate-500">,</span>
                    ) : null}
                  </motion.p>
                ))}
                <p className="text-slate-500">{"}"}</p>
                <p className="mt-1">
                  <span className="text-accent">$</span>
                  <span className="ml-1 inline-block h-4 w-2 translate-y-0.5 bg-accent/80 animate-blink" />
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {stats.map((s) => (
            <div
              key={s.label}
              className="card px-5 py-4"
            >
              <p className="font-display text-2xl font-bold text-white">
                <span className="text-gradient">{s.value}</span>
              </p>
              <p className="mt-1 text-xs text-slate-400">{s.label}</p>
            </div>
          ))}
        </motion.div>
      </div>

      {/* hint */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-6">
        <button
          onClick={() => scrollTo("experience")}
          className="group inline-flex items-center gap-2 font-mono text-xs text-slate-500 hover:text-accent transition"
        >
          scroll for more
          <ArrowUpRight className="h-3.5 w-3.5 rotate-[135deg] group-hover:translate-y-0.5 transition" />
        </button>
      </div>
    </section>
  );
}
