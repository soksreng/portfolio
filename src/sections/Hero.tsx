import { motion } from "framer-motion";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import { profile, skills } from "../data/profile";
import Pill from "../components/Pill";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hero() {
  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section id="home" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        {/* animated background grain */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <motion.div
            aria-hidden
            className="absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
            animate={{ y: [0, 16, 0], opacity: [0.75, 0.95, 0.75] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute top-[30%] -left-24 h-72 w-72 rounded-full bg-white/5 blur-3xl"
            animate={{ x: [0, 12, 0], opacity: [0.5, 0.75, 0.5] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/5 blur-3xl"
            animate={{ x: [0, -10, 0], opacity: [0.45, 0.7, 0.45] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <motion.div variants={stagger} initial="hidden" animate="show">
            <motion.p variants={item} className="text-white/70">
              Hi, I’m <span className="name-shine">{profile.name}</span> —{" "}
              {profile.title}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-3 text-4xl sm:text-5xl font-semibold leading-tight"
            >
              I build clean, fast UIs and reliable backend features.
            </motion.h1>

            <motion.p variants={item} className="mt-4 text-white/70 max-w-xl">
              {profile.summary}
            </motion.p>

            <motion.div variants={item} className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-white text-[#0b0f17] px-4 py-2.5 font-medium hover:opacity-90 transition active:scale-[0.98]"
              >
                <Mail className="h-4 w-4" />
                Email me
              </a>
              
              <button
                onClick={() => scrollTo("projects")}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2.5 text-white hover:bg-white/10 hover:-translate-y-[1px] transition active:scale-[0.98]"
              >
                View projects <ArrowUpRight className="h-4 w-4" />
              </button>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap items-center gap-3 text-sm text-white/70"
            >
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> {profile.location}
              </span>
              {profile.phone ? (
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {profile.phone}
                </span>
              ) : null}
            </motion.div>

            <motion.div variants={item} className="mt-8 flex flex-wrap gap-2">
              {skills.map((s) => (
                <Pill key={s}>{s}</Pill>
              ))}
            </motion.div>
          </motion.div>

          {/* right card with hover */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            whileHover={{ y: -6 }}
            className="relative"
          >
            <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8 shadow-[0_0_0_1px_rgba(255,255,255,0.05)]">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-white/60">What I do</p>
                  <h3 className="mt-1 text-xl font-semibold">
                    Building thoughtful, reliable software
                  </h3>
                  <p className="mt-2 text-white/70 text-sm">
                    I care about clean code, intuitive interfaces, and systems
                    that feel fast, clear, and dependable from end to end.
                  </p>
                </div>
                <div className="h-12 w-12 rounded-2xl border border-white/10 bg-white/10 grid place-items-center">
                  <span className="text-lg">⚡</span>
                </div>
              </div>

              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/10 bg-[#0b0f17]/40 p-4 hover:bg-white/5 transition">
                  <p className="text-xs text-white/60">Strength</p>
                  <p className="mt-1 font-medium">Frontend polish</p>
                  <p className="mt-1 text-sm text-white/70">
                    Responsive layouts, animations, clean components.
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-[#0b0f17]/40 p-4 hover:bg-white/5 transition">
                  <p className="text-xs text-white/60">Also comfortable with</p>
                  <p className="mt-1 font-medium">Backend support</p>
                  <p className="mt-1 text-sm text-white/70">
                    APIs, auth, debugging, and data workflows.
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute -z-10 -inset-3 rounded-[2.25rem] bg-white/5 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
