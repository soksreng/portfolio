import { useEffect, useMemo, useState, useRef } from "react";
import { Github, Linkedin, Menu, X } from "lucide-react";
import { profile } from "../data/profile";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

type NavItem = { id: string; label: string };

function useActiveSection(sectionIds: string[]) {
  const [active, setActive] = useState(sectionIds[0] ?? "home");
  const lockUntilRef = useRef(0);

  useEffect(() => {
    const els = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        const el = best?.target as HTMLElement | undefined;
        if (!el?.id) return;
        if (Date.now() < lockUntilRef.current) return;
        setActive(el.id);
      },
      {
        threshold: [0.1, 0.2, 0.3, 0.4, 0.5],
        rootMargin: "-20% 0px -45% 0px",
      }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sectionIds]);

  const setActiveLocked = (id: string) => {
    lockUntilRef.current = Date.now() + 700;
    setActive(id);
  };

  return [active, setActiveLocked] as const;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const isProjectPage = pathname.startsWith("/projects/");
  const [menuOpen, setMenuOpen] = useState(false);

  const items: NavItem[] = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "skills", label: "Skills" },
      { id: "education", label: "Education" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const [active, setActive] = useActiveSection(items.map((x) => x.id));

  const scrollTo = (id: string) => {
    setActive(id);
    setMenuOpen(false);
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-base/80 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <Link
          to="/"
          className="group inline-flex items-baseline font-mono text-base font-medium text-white"
          aria-label="Go to home"
        >
          <span className="text-accent">~/</span>
          <span className="ml-0.5">sokchan</span>
          <span className="ml-0.5 inline-block h-[1em] w-[7px] translate-y-[2px] bg-accent/80 animate-blink" />
        </Link>

        {isProjectPage ? (
          <Link
            to="/#projects"
            className="rounded-lg px-3 py-2 text-sm border border-white/10 bg-white/[0.04] text-slate-300 hover:border-accent/40 hover:text-white transition"
          >
            ← Back to projects
          </Link>
        ) : (
          <nav className="hidden md:flex items-center gap-1">
            {items.map((it) => {
              const isActive = active === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.id)}
                  className={
                    "rounded-lg px-3 py-2 text-sm transition " +
                    (isActive
                      ? "text-accent"
                      : "text-slate-400 hover:text-white")
                  }
                >
                  {it.label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex items-center gap-2">
          {profile.github ? (
            <a
              className="hidden sm:inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-accent/40 hover:text-accent transition"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : null}
          {profile.linkedin ? (
            <a
              className="hidden sm:inline-flex rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:border-accent/40 hover:text-accent transition"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}

          {!isProjectPage ? (
            <button
              className="md:hidden rounded-lg border border-white/10 bg-white/[0.04] p-2 text-slate-300 hover:text-white transition"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          ) : null}
        </div>
      </div>

      {/* mobile menu */}
      <AnimatePresence>
        {menuOpen && !isProjectPage ? (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-white/[0.06] bg-base/95 backdrop-blur"
          >
            <div className="px-4 py-3 grid gap-1">
              {items.map((it) => (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.id)}
                  className={
                    "rounded-lg px-3 py-2.5 text-left text-sm transition " +
                    (active === it.id
                      ? "bg-white/[0.06] text-white"
                      : "text-slate-400 hover:text-white")
                  }
                >
                  {it.label}
                </button>
              ))}
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
