import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "ABOUT", to: "/", hash: "club" },
  { label: "MISSION", to: "/", hash: "mission" },
  { label: "EVENTS", to: "/", hash: "events" },
  { label: "TEAM", to: "/team", hash: undefined },
  { label: "MENTORS", to: "/mentors", hash: undefined },
] as const;

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-border bg-background/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <Link
            to="/"
            className="group flex items-baseline gap-2"
            aria-label="CPC — home"
          >
            <span className="font-display text-xl font-black tracking-tight font-expanded">
              CPC
            </span>
            <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-primary">
              VTU
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                {...(link.hash ? { hash: link.hash } : {})}
                className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground transition-colors duration-300 hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/"
              hash="connect"
              className="border border-primary/60 px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-primary transition-all duration-300 hover:bg-primary hover:text-primary-foreground"
            >
              JOIN CPC
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="flex min-h-11 min-w-11 items-center justify-center text-foreground md:hidden"
          >
            <Menu className="size-6" strokeWidth={1.5} />
          </button>
        </nav>
      </header>

      {/* Mobile full-screen menu */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-background transition-all duration-500 md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex h-16 items-center justify-between px-5">
          <span className="font-display text-xl font-black font-expanded">CPC</span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex min-h-11 min-w-11 items-center justify-center text-foreground"
          >
            <X className="size-6" strokeWidth={1.5} />
          </button>
        </div>
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col justify-center gap-2 px-8"
        >
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.label}
              to={link.to}
              {...(link.hash ? { hash: link.hash } : {})}
              onClick={() => setOpen(false)}
              className={cn(
                "group flex items-baseline gap-4 border-b border-border py-5 transition-all duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
            >
              <span className="font-mono text-[10px] tracking-[0.3em] text-primary">
                0{i + 1}
              </span>
              <span className="font-display text-3xl font-extrabold tracking-tight font-expanded transition-colors group-hover:text-primary">
                {link.label}
              </span>
            </Link>
          ))}
          <Link
            to="/"
            hash="connect"
            onClick={() => setOpen(false)}
            className={cn(
              "mt-8 inline-flex items-center justify-center border border-primary px-6 py-4 font-mono text-xs tracking-[0.28em] text-primary transition-all duration-500",
              open ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
            )}
            style={{ transitionDelay: open ? "440ms" : "0ms" }}
          >
            JOIN CPC
          </Link>
        </nav>
        <p className="px-8 pb-8 font-mono text-[10px] tracking-[0.25em] text-muted-foreground">
          VISVESVARAYA TECHNOLOGICAL UNIVERSITY
        </p>
      </div>
    </>
  );
}
