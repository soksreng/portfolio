import { useEffect, useMemo, useState, useRef } from "react";
import { Github, Linkedin } from "lucide-react";
import { profile } from "../data/profile";
import { Link, useLocation } from "react-router-dom";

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
    lockUntilRef.current = Date.now() + 700; // ~0.7s feels right
    setActive(id);
  };

  return [active, setActiveLocked] as const;
}

export default function Navbar() {
  const { pathname } = useLocation();
  const isProjectPage = pathname.startsWith("/projects/");

  const items: NavItem[] = useMemo(
    () => [
      { id: "home", label: "Home" },
      { id: "experience", label: "Experience" },
      { id: "projects", label: "Projects" },
      { id: "contact", label: "Contact" },
    ],
    []
  );

  const [active, setActive] = useActiveSection(items.map((x) => x.id));

  const scrollTo = (id: string) => {
    setActive(id); // instantly move underline
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0b0f17]/70 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        <Link
          to={"/"}
          className="inline-flex items-center gap-2 group"
          aria-label="Go to home"
        >
          <span className="h-8 w-8 rounded-xl overflow-hidden border border-white/10 group-hover:border-white/20 transition shadow-sm group-hover:shadow-[0_0_0_1px_rgba(255,255,255,0.15)]">
            <img
              src="/images/me.png"
              alt="Sok Sreng Chan"
              className="h-full w-full object-cover group-hover:scale-105 transition"
            />
          </span>

          <span className="name-shine">{profile.name}</span>
        </Link>

        {/* On project detail pages, show a back link instead of section scroll */}
        {isProjectPage ? (
          <div className="flex items-center gap-3">
            <Link
              to="/#projects"
              className="rounded-xl px-3 py-2 text-sm border border-white/10 bg-white/5 text-white/80 hover:bg-white/10 hover:text-white transition"
            >
              Back to projects
            </Link>
          </div>
        ) : (
          <nav className="flex items-center gap-1">
            {items.map((it) => {
              const isActive = active === it.id;
              return (
                <button
                  key={it.id}
                  onClick={() => scrollTo(it.id)}
                  className={
                    "relative rounded-xl px-3 py-2 text-sm transition " +
                    (isActive ? "text-white" : "text-white/70 hover:text-white")
                  }
                >
                  {it.label}
                  <span
                    className={
                      "absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full transition-all duration-300 " +
                      (isActive
                        ? "bg-white/80 opacity-100"
                        : "bg-white/0 opacity-0")
                    }
                  />
                </button>
              );
            })}
          </nav>
        )}

        <div className="hidden sm:flex items-center gap-2">
          {profile.github ? (
            <a
              className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 hover:-translate-y-[1px] transition"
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
              className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 hover:-translate-y-[1px] transition"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
