import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { type TeamMember } from "@/data/club";
import { getPublicTeam } from "@/lib/cms";

export const Route = createFileRoute("/team")({
  loader: async () => {
    const groups = await getPublicTeam();
    return { groups };
  },
  head: () => ({
    meta: [
      { title: "The Team — CPC | Competitive Programming Club, VTU" },
      {
        name: "description",
        content:
          "Meet the student team behind the Competitive Programming Club at Visvesvaraya Technological University — building the community, experiences and initiatives that define CPC.",
      },
      { property: "og:title", content: "The Team — CPC | VTU" },
      {
        property: "og:description",
        content:
          "The people behind CPC — a student team building the community, experiences and initiatives that define the club.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/team" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/team" }],
  }),
  component: TeamPage,
});

function TeamPage() {
  const { groups } = Route.useLoaderData();
  const teamGroups = groups;
  return (
    <main className="bg-background">
      {/* Hero */}
      <section className="grain relative overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="animate-drift pointer-events-none absolute -top-1/3 right-[-10%] h-[60vh] w-[50vw] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.68 0.175 245 / 24%), transparent 65%)",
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
            <h1 className="font-display mt-10 text-[clamp(3rem,9vw,7.5rem)] leading-[0.92] font-black tracking-tight font-expanded">
              THE PEOPLE
              <br />
              BEHIND CPC<span className="text-primary">.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
              A student team building the community, experiences and initiatives
              that define CPC.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Groups */}
      {teamGroups.map((group, groupIndex) => (
        <section
          key={group.name}
          aria-labelledby={`group-${group.name}`}
          className="border-b border-border last:border-b-0"
        >
          <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24">
            <Reveal className="mb-10 flex items-center gap-4">
              <span className="font-mono text-xs tracking-[0.3em] text-primary">
                0{groupIndex + 1}
              </span>
              <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
              <h2
                id={`group-${group.name}`}
                className="font-mono text-xs tracking-[0.3em] text-muted-foreground"
              >
                {group.name}
              </h2>
            </Reveal>

            {group.members.length === 0 ? (
              <Reveal>
                <RosterPending />
              </Reveal>
            ) : (
              <ul className="grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
                {group.members.map((member, i) => (
                  <li key={member.name} className="bg-background">
                    <MemberCard member={member} delay={i * 70} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}
    </main>
  );
}

function RosterPending() {
  return (
    <div className="border border-dashed border-border p-10 sm:p-14">
      <p className="font-display text-xl font-extrabold tracking-tight sm:text-2xl">
        ROSTER ANNOUNCEMENT
      </p>
      <p className="mt-3 font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
        COMING SOON.
      </p>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
        The official team roster for this group will be published once announced
        by the club.
      </p>
    </div>
  );
}

function MemberCard({ member, delay }: { member: TeamMember; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="group h-full p-7 transition-colors duration-500 hover:bg-surface-raised">
        <div className="relative aspect-[4/5] overflow-hidden bg-surface">
          {member.photo ? (
            <img
              src={member.photo}
              alt={`Portrait of ${member.name}`}
              loading="lazy"
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex size-full items-center justify-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            >
              <span className="font-display text-outline text-6xl font-black font-expanded">
                {member.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </span>
            </div>
          )}
          {member.bio && (
            <p className="absolute inset-x-0 bottom-0 translate-y-full bg-background/90 p-4 text-xs leading-relaxed text-muted-foreground backdrop-blur-sm transition-transform duration-500 group-hover:translate-y-0">
              {member.bio}
            </p>
          )}
        </div>
        <h3 className="font-display mt-5 text-xl font-extrabold tracking-tight">
          {member.name}
        </h3>
        <p className="mt-1 font-mono text-[10px] tracking-[0.24em] text-primary">
          {member.role.toUpperCase()}
        </p>
        {(member.linkedin || member.github || member.email) && (
          <div className="mt-4 flex gap-4">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} on LinkedIn`}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Linkedin className="size-4" strokeWidth={1.5} />
              </a>
            )}
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${member.name} on GitHub`}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Github className="size-4" strokeWidth={1.5} />
              </a>
            )}
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                aria-label={`Email ${member.name}`}
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4" strokeWidth={1.5} />
              </a>
            )}
          </div>
        )}
      </article>
    </Reveal>
  );
}

// Keep ArrowUpRight referenced for future social-link styles
void ArrowUpRight;
