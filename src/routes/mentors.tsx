import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Linkedin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { type Mentor } from "@/data/club";
import { getPublicMentors } from "@/lib/cms";

export const Route = createFileRoute("/mentors")({
  loader: async () => {
    const groups = await getPublicMentors();
    return { groups };
  },
  head: () => ({
    meta: [
      { title: "Mentors — CPC | Competitive Programming Club, VTU" },
      {
        name: "description",
        content:
          "The faculty, alumni, industry and technical mentors who support, guide and help shape the Competitive Programming Club community at VTU.",
      },
      { property: "og:title", content: "Mentors — CPC | VTU" },
      {
        property: "og:description",
        content:
          "Guidance beyond the classroom — the people who support and shape the CPC community at VTU.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/mentors" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/mentors" }],
  }),
  component: MentorsPage,
});

function MentorsPage() {
  const { groups } = Route.useLoaderData();
  const mentorGroups = groups;
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="animate-drift-slow pointer-events-none absolute -top-1/3 left-[-10%] h-[60vh] w-[50vw] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.78 0.14 218 / 20%), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-5 pt-40 pb-24 sm:px-8 sm:pb-32">
          <Reveal>
            <Link
              to="/"
              className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              BACK TO HOME
            </Link>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="font-display mt-10 text-[clamp(2.8rem,8.5vw,7rem)] leading-[0.92] font-black tracking-tight font-expanded">
              GUIDANCE BEYOND
              <br />
              THE CLASSROOM<span className="text-primary">.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              The people who support, guide and help shape the CPC community.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mentor categories — only rendered once populated */}
      {mentorGroups.every((group) => group.mentors.length === 0) ? (
        <section aria-label="Mentor announcements" className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <Reveal>
              <div className="relative overflow-hidden border border-border bg-surface p-10 sm:p-16">
                <span
                  aria-hidden="true"
                  className="font-display text-outline pointer-events-none absolute -top-6 right-0 text-[clamp(5rem,16vw,12rem)] leading-none font-black tracking-tighter opacity-50 select-none font-expanded"
                >
                  SOON
                </span>
                <p className="eyebrow">MENTOR ANNOUNCEMENTS</p>
                <p className="font-display relative mt-6 max-w-2xl text-2xl leading-snug font-extrabold tracking-tight sm:text-4xl">
                  Faculty, alumni, industry and technical mentors will be
                  introduced here.
                </p>
                <p className="relative mt-6 font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
                  COMING SOON.
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      ) : (
        mentorGroups
          .filter((group) => group.mentors.length > 0)
          .map((group, groupIndex) => (
            <section
              key={group.name}
              aria-labelledby={`mentor-group-${group.name}`}
              className="border-b border-border last:border-b-0"
            >
              <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
                <Reveal className="mb-10 flex items-center gap-4">
                  <span className="font-mono text-xs tracking-[0.3em] text-primary">
                    0{groupIndex + 1}
                  </span>
                  <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
                  <h2
                    id={`mentor-group-${group.name}`}
                    className="font-mono text-xs tracking-[0.3em] text-muted-foreground"
                  >
                    {group.name}
                  </h2>
                </Reveal>
                <ul className="grid gap-8 md:grid-cols-2">
                  {group.mentors.map((mentor, i) => (
                    <li key={mentor.name}>
                      <MentorCard mentor={mentor} delay={i * 90} />
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          ))
      )}
    </main>
  );
}

function MentorCard({ mentor, delay }: { mentor: Mentor; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="group relative h-full overflow-hidden border border-border bg-surface p-8 transition-colors duration-500 hover:border-primary/40 sm:p-10">
        <span
          aria-hidden="true"
          className="absolute top-0 left-0 h-px w-0 bg-primary transition-all duration-700 group-hover:w-full"
        />
        <div className="flex flex-col gap-8 sm:flex-row">
          <div className="relative aspect-square w-full max-w-40 shrink-0 overflow-hidden bg-surface-raised">
            {mentor.photo ? (
              <img
                src={mentor.photo}
                alt={`Portrait of ${mentor.name}`}
                loading="lazy"
                className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex size-full items-center justify-center"
              >
                <span className="font-display text-outline-cobalt text-4xl font-black font-expanded">
                  {mentor.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")
                    .slice(0, 2)}
                </span>
              </div>
            )}
          </div>
          <div>
            <h3 className="font-display text-2xl font-extrabold tracking-tight">
              {mentor.name}
            </h3>
            <p className="mt-2 font-mono text-[10px] tracking-[0.24em] text-primary">
              {mentor.designation.toUpperCase()}
            </p>
            <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
              {mentor.affiliation.toUpperCase()}
            </p>
            {mentor.intro && (
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {mentor.intro}
              </p>
            )}
            {mentor.linkedin && (
              <a
                href={mentor.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="size-3.5" strokeWidth={1.5} />
                PROFESSIONAL PROFILE
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
