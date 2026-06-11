import type { FormEventHandler } from "react";
import { motion } from "framer-motion";
import Section from "../components/Section";
import { profile } from "../data/profile";
import { Mail, MapPin, Phone, Github, Linkedin, Send } from "lucide-react";
import { buildMailto } from "../utils/mailto";

const inputClasses =
  "rounded-xl border border-white/10 bg-base/60 px-4 py-3 text-white placeholder:text-slate-600 outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/15 transition";

export default function Contact() {
  const onSubmit: FormEventHandler<HTMLFormElement> = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const from = String(fd.get("email") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    window.location.href = buildMailto({
      to: profile.email,
      name,
      from,
      message,
    });
  };

  return (
    <Section
      id="contact"
      index="05"
      eyebrow="Have a role, a project, or just want to say hi? My inbox is open."
      title="Contact"
    >
      <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="card relative overflow-hidden p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-accent/10 blur-3xl" />

          <h3 className="font-display text-2xl font-semibold text-white">
            Let's build something{" "}
            <span className="text-gradient">together</span>.
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            I'm open to software engineering roles and interesting projects —
            especially anything touching full-stack development, fintech, or AI
            automation. Email is the fastest way to reach me.
          </p>

          <div className="mt-6 space-y-3 font-mono text-sm text-slate-300">
            <a
              className="flex items-center gap-3 hover:text-accent transition"
              href={`mailto:${profile.email}`}
            >
              <Mail className="h-4 w-4 text-accent/70" /> {profile.email}
            </a>
            {profile.phone ? (
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-accent/70" /> {profile.phone}
              </div>
            ) : null}
            <div className="flex items-center gap-3">
              <MapPin className="h-4 w-4 text-accent/70" /> {profile.location}
            </div>
          </div>

          <div className="mt-7 flex items-center gap-3">
            {profile.github ? (
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-300 hover:border-accent/40 hover:text-white transition active:scale-[0.98]"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            ) : null}
            {profile.linkedin ? (
              <a
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm text-slate-300 hover:border-accent/40 hover:text-white transition active:scale-[0.98]"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            ) : null}
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          className="card p-6 sm:p-8"
        >
          <p className="font-mono text-xs text-accent">// quick message</p>
          <p className="mt-2 text-sm text-slate-400">
            This opens your email app with everything pre-filled.
          </p>

          <div className="mt-5 grid gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5">
                <span className="text-sm text-slate-300">Name</span>
                <input
                  name="name"
                  required
                  className={inputClasses}
                  placeholder="Your name"
                />
              </label>
              <label className="grid gap-1.5">
                <span className="text-sm text-slate-300">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  className={inputClasses}
                  placeholder="you@example.com"
                />
              </label>
            </div>

            <label className="grid gap-1.5">
              <span className="text-sm text-slate-300">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                className={`resize-none ${inputClasses}`}
                placeholder="Drop your message here..."
              />
            </label>

            <button
              type="submit"
              className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 font-medium text-[#04211c] hover:brightness-110 transition active:scale-[0.98]"
            >
              <Send className="h-4 w-4" /> Send message
            </button>
          </div>
        </motion.form>
      </div>

      <footer className="mt-14 flex flex-col items-center gap-2 border-t border-white/[0.06] pt-8 text-center">
        <p className="font-mono text-xs text-slate-500">
          <span className="text-accent">~/</span>sokchan — designed & built by{" "}
          {profile.name}
        </p>
        <p className="text-xs text-slate-600">
          © {new Date().getFullYear()} · React + TypeScript + Tailwind ·
          Thanks for stopping by.
        </p>
      </footer>
    </Section>
  );
}
