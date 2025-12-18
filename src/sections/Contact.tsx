import type { FormEventHandler } from "react";
import { motion } from "framer-motion";
import Section from "../components/Section";
import { profile } from "../data/profile";
import { Mail, MapPin, Phone, Github, Linkedin } from "lucide-react";
import { buildMailto } from "../utils/mailto";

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
    <Section id="contact" eyebrow="Let’s talk" title="Contact">
      <div className="scroll-mt-24 grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold">Message me</h3>
          <p className="mt-2 text-white/70 text-sm">
            Email is the best way to get in touch. Sharing a bit of context is
            always appreciated.
          </p>

          <div className="mt-5 space-y-3 text-sm text-white/75">
            <a
              className="flex items-center gap-2 hover:text-white transition"
              href={`mailto:${profile.email}`}
            >
              <Mail className="h-4 w-4" /> {profile.email}
            </a>
            {profile.phone ? (
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4" /> {profile.phone}
              </div>
            ) : null}
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" /> {profile.location}
            </div>

            <div className="flex items-center gap-3 pt-2">
              {profile.github ? (
                <a
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 hover:-translate-y-[1px] transition active:scale-[0.98]"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
              ) : null}
              {profile.linkedin ? (
                <a
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 hover:-translate-y-[1px] transition active:scale-[0.98]"
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              ) : null}
            </div>
          </div>
        </motion.div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-20%" }}
          className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-8"
        >
          <h3 className="text-lg font-semibold">Quick form</h3>
          <p className="mt-2 text-white/70 text-sm">
            This opens your email app so you can reach out directly.
          </p>

          <div className="mt-5 grid gap-3">
            <label className="grid gap-1">
              <span className="text-sm text-white/70">Name</span>
              <input
                name="name"
                required
                className="rounded-2xl border border-white/10 bg-[#0b0f17]/40 px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-white/25 focus:ring-2 focus:ring-white/10 transition"
                placeholder="Your name"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-sm text-white/70">Email</span>
              <input
                name="email"
                type="email"
                required
                className="rounded-2xl border border-white/10 bg-[#0b0f17]/40 px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-white/25 focus:ring-2 focus:ring-white/10 transition"
                placeholder="you@example.com"
              />
            </label>

            <label className="grid gap-1">
              <span className="text-sm text-white/70">Message</span>
              <textarea
                name="message"
                required
                rows={5}
                className="resize-none rounded-2xl border border-white/10 bg-[#0b0f17]/40 px-4 py-3 text-white placeholder:text-white/30 outline-none focus:border-white/25 focus:ring-2 focus:ring-white/10 transition"
                placeholder="Drop your message here..."
              />
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-[#0b0f17] px-4 py-3 font-medium hover:opacity-90 hover:-translate-y-[1px] transition active:scale-[0.98]"
            >
              Send
            </button>
          </div>
        </motion.form>
      </div>

      <footer className="mt-12 border-t border-white/10 pt-8 text-sm text-white/60">
        © {new Date().getFullYear()} {profile.name}. Thanks for stopping by.
      </footer>
    </Section>
  );
}
