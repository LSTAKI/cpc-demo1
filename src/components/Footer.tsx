import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { clubInfo, contactInfo, joinUrl, socialLinks } from "@/data/club";

const FOOTER_LINKS = [
  { label: "CLUB", to: "/", hash: "club" },
  { label: "MISSION", to: "/", hash: "mission" },
  { label: "VISION", to: "/", hash: "vision" },
  { label: "LEARNING", to: "/", hash: "learning" },
  { label: "CULTURE", to: "/", hash: "culture" },
  { label: "ACTIVITIES", to: "/", hash: "activities" },
  { label: "EVENTS", to: "/", hash: "events" },
  { label: "TEAM", to: "/team", hash: undefined },
  { label: "MENTORS", to: "/mentors", hash: undefined },
  { label: "JOIN", to: "/", hash: "connect" },
] as const;

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={clubInfo.officialLogoUrl}
                alt="CPC Official Logo"
                className="h-12 w-12 rounded-full object-cover ring-1 ring-primary/40 shadow-[0_0_20px_rgba(43,149,255,0.2)]"
              />
              <div>
                <p className="font-display text-2xl font-black tracking-tight font-expanded">
                  CPC
                </p>
                <p className="font-mono text-[10px] tracking-[0.25em] text-primary">
                  VTU
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {clubInfo.name}
              <br />
              {clubInfo.university}
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.15em] text-muted-foreground/80">
              Contact:{" "}
              <a
                href={`mailto:${contactInfo.email}`}
                className="text-foreground underline decoration-primary/50 underline-offset-4 hover:text-primary transition-colors"
              >
                {contactInfo.email}
              </a>
            </p>
          </div>

          <nav aria-label="Footer Navigation">
            <p className="eyebrow mb-5">SITEMAP</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    {...(link.hash ? { hash: link.hash } : {})}
                    className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow mb-5">CONNECT</p>
            <ul className="space-y-3">
              {socialLinks.map((social) => (
                <li key={social.label}>
                  {social.href ? (
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
                    >
                      {social.label.toUpperCase()}
                      <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground/60">
                      {social.label.toUpperCase()}
                      <span className="text-[9px] text-primary/70">TBA</span>
                    </span>
                  )}
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={joinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-primary/60 px-4 py-2 font-mono text-[10px] tracking-[0.24em] text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  PUBLIC REGISTRATION FORM
                  <ArrowUpRight className="size-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
            © 2026 {clubInfo.name.toUpperCase()}, {clubInfo.universityShort}
          </p>
          <p className="font-mono text-[10px] tracking-[0.3em] text-primary">
            THINK. CODE. COMPETE.
          </p>
        </div>
      </div>
    </footer>
  );
}
