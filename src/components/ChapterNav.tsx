import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export interface Chapter {
  id: string;
  num: string;
  label: string;
}

/**
 * Fixed chapter indicator for the long-form home page.
 * Tracks the visible section with an IntersectionObserver and
 * smooth-scrolls on click. Desktop-only; mobile uses the navbar menu.
 */
export function ChapterNav({ chapters }: { chapters: Chapter[] }) {
  const [active, setActive] = useState<string>(chapters[0]?.id ?? "");

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [chapters]);

  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  return (
    <nav
      aria-label="Chapters"
      className="fixed top-1/2 right-6 z-40 hidden -translate-y-1/2 xl:block"
    >
      <ul className="flex flex-col gap-4">
        {chapters.map((chapter) => {
          const isActive = active === chapter.id;
          return (
            <li key={chapter.id}>
              <button
                type="button"
                onClick={() => go(chapter.id)}
                aria-label={`Go to chapter ${chapter.num} — ${chapter.label}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center justify-end gap-3"
              >
                <span
                  className={cn(
                    "font-mono text-[9px] tracking-[0.25em] transition-all duration-500",
                    isActive
                      ? "translate-x-0 text-primary opacity-100"
                      : "translate-x-2 text-muted-foreground opacity-0 group-hover:translate-x-0 group-hover:opacity-70",
                  )}
                >
                  {chapter.num} — {chapter.label}
                </span>
                <span
                  className={cn(
                    "block h-px transition-all duration-500",
                    isActive
                      ? "w-8 bg-primary"
                      : "w-4 bg-muted-foreground/40 group-hover:bg-muted-foreground",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
