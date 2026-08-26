import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ChapterNav, type Chapter } from "@/components/ChapterNav";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import {
  aboutKeywords,
  activities,
  clubInfo,
  contactInfo,
  joinUrl,
  mission,
  pastEvents,
  socialLinks,
  upcomingEvents,
  vision,
} from "@/data/club";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "CPC — Competitive Programming Club | VTU" },
      {
        name: "description",
        content:
          "Competitive Programming Club of Visvesvaraya Technological University — a student-driven community focused on competitive programming, problem solving, collaboration and technical excellence.",
      },
      { property: "og:title", content: "CPC — Competitive Programming Club | VTU" },
      {
        property: "og:description",
        content:
          "A student-driven technical community at Visvesvaraya Technological University. Think. Code. Compete.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const CHAPTERS: Chapter[] = [
  { id: "club", num: "01", label: "CLUB" },
  { id: "mission", num: "02", label: "MISSION" },
  { id: "vision", num: "03", label: "VISION" },
  { id: "activities", num: "04", label: "ACTIVITIES" },
  { id: "events", num: "05", label: "EVENTS" },
  { id: "team", num: "06", label: "TEAM" },
  { id: "mentors", num: "07", label: "MENTORS" },
  { id: "connect", num: "08", label: "CONNECT" },
];

function HomePage() {
  return (
    <main className="bg-background">
      <ChapterNav chapters={CHAPTERS} />
      <Hero />
      <AboutSection />
      <MissionSection />
      <VisionSection />
      <ActivitiesSection />
      <EventsSection />
      <TeamTeaser />
      <MentorsTeaser />
      <ConnectSection />
    </main>
  );
}

/* ---------------- HERO ---------------- */

function Hero() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="grain relative flex min-h-svh flex-col overflow-hidden"
    >
      {/* Atmospheric fallback glows (also sit beneath the canvas) */}
      <div
        aria-hidden="true"
        className="animate-drift absolute -top-1/4 left-1/2 h-[70vh] w-[70vw] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.75 0.125 62 / 18%), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-drift-slow absolute right-[-10%] bottom-[-20%] h-[50vh] w-[50vw] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.4 0.04 264 / 40%), transparent 70%)",
        }}
      />
      {/* Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 45%, transparent 55%, var(--color-background) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-28 pb-20 sm:px-8">
        <Reveal>
          <p className="eyebrow flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
            VISVESVARAYA TECHNOLOGICAL UNIVERSITY
          </p>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mt-8">
            <span className="font-display block text-[clamp(5rem,18vw,15rem)] leading-[0.85] font-black tracking-tighter font-expanded">
              CPC
            </span>
            <span className="font-display mt-6 block text-[clamp(1.4rem,4vw,3rem)] leading-[1.02] font-extrabold tracking-tight text-muted-foreground">
              COMPETITIVE
              <br />
              PROGRAMMING
              <br />
              <span className="text-foreground">CLUB</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p
            aria-label={clubInfo.tagline.join(" ")}
            className="font-display mt-12 text-[clamp(1.6rem,5vw,3.5rem)] leading-none font-black tracking-tight"
          >
            {clubInfo.tagline.map((word, i) => (
              <span
                key={word}
                aria-hidden="true"
                className={i === 1 ? "text-outline-ember mr-4 inline-block" : "mr-4 inline-block"}
              >
                {word}
              </span>
            ))}
          </p>
        </Reveal>

        <Reveal delay={340}>
          <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {clubInfo.intro}
          </p>
        </Reveal>

        <Reveal delay={440} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#club"
            className="group inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-primary-foreground transition-colors duration-300 hover:bg-foreground hover:text-background"
          >
            DISCOVER CPC
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#events"
            className="group inline-flex items-center gap-2 border border-border px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            UPCOMING EVENTS
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>

      <div className="relative z-10 flex justify-center pb-8">
        <a
          href="#club"
          className="flex flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="font-mono text-[9px] tracking-[0.35em]">SCROLL TO EXPLORE</span>
          <span className="animate-scroll-hint block h-10 w-px bg-current" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

/* ---------------- 01 / THE CLUB ---------------- */

function AboutSection() {
  return (
    <section id="club" aria-labelledby="club-heading" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="01" label="THE CLUB" />
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2
                id="club-heading"
                className="font-display text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.95] font-black tracking-tight font-expanded"
              >
                MORE THAN
                <br />A CLUB<span className="text-primary">.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-10 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {clubInfo.about}
              </p>
            </Reveal>
          </div>
          <ul className="flex flex-col justify-end" aria-label="Club values">
            {aboutKeywords.map((keyword, i) => (
              <Reveal as="li" key={keyword} delay={i * 90}>
                <div className="group flex items-baseline justify-between border-b border-border py-5 transition-colors duration-500 hover:border-primary/50">
                  <span className="font-display text-xl font-bold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-2xl">
                    {keyword}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.3em] text-muted-foreground/60">
                    0{i + 1}
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 02 / MISSION ---------------- */

function MissionSection() {
  return (
    <section
      id="mission"
      aria-labelledby="mission-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface"
    >
      <span
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute -top-8 left-0 text-[clamp(8rem,26vw,22rem)] leading-none font-black tracking-tighter opacity-60 select-none font-expanded"
      >
        MISSION
      </span>
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-44">
        <SectionHead num="02" label="MISSION" />
        <Reveal>
          <h2
            id="mission-heading"
            className="font-display max-w-5xl text-[clamp(1.9rem,4.6vw,3.8rem)] leading-[1.12] font-extrabold tracking-tight"
          >
            {mission}
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 03 / VISION ---------------- */

function VisionSection() {
  return (
    <section
      id="vision"
      aria-labelledby="vision-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border"
    >
      <span
        aria-hidden="true"
        className="font-display text-outline pointer-events-none absolute right-0 -bottom-10 text-[clamp(8rem,26vw,22rem)] leading-none font-black tracking-tighter opacity-60 select-none font-expanded"
      >
        VISION
      </span>
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute top-0 right-1/4 h-[40vh] w-[40vw] rounded-full opacity-15 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.75 0.125 62 / 22%), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-44">
        <SectionHead num="03" label="VISION" />
        <Reveal>
          <h2
            id="vision-heading"
            className="font-display ml-auto max-w-5xl text-right text-[clamp(1.9rem,4.6vw,3.8rem)] leading-[1.12] font-extrabold tracking-tight"
          >
            {vision}
          </h2>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 04 / WHAT WE DO ---------------- */

function ActivitiesSection() {
  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-20 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="04" label="WHAT WE DO" />
        <Reveal>
          <h2 id="activities-heading" className="sr-only">
            What we do
          </h2>
        </Reveal>
        <ol>
          {activities.map((activity, i) => (
            <Reveal as="li" key={activity.title} delay={i * 60}>
              <div className="group grid gap-3 border-t border-border py-8 transition-colors duration-500 last:border-b hover:bg-background/60 sm:grid-cols-[80px_1fr_1.2fr] sm:items-baseline sm:gap-8 sm:px-4">
                <span className="font-mono text-xs tracking-[0.3em] text-primary">
                  0{i + 1}
                </span>
                <h3 className="font-display text-2xl font-extrabold tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:text-3xl">
                  {activity.title}
                </h3>
                <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:justify-self-end sm:text-right">
                  {activity.description}
                </p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------------- 05 / EVENTS ---------------- */

function EventsSection() {
  return (
    <section id="events" aria-labelledby="events-heading" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="05" label="EVENTS" />
        <Reveal>
          <h2
            id="events-heading"
            className="font-display max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
          >
            WHAT'S
            <br />
            COMING UP<span className="text-primary">.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Contests, workshops and community gatherings. Dates and venues are
            announced through official club channels.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {upcomingEvents.map((event, i) => (
            <Reveal key={event.id} delay={(i % 3) * 80} className="bg-background">
              <article className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface-raised">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.28em] text-primary">
                    {event.type}
                  </span>
                  <span className="border border-border px-2 py-1 font-mono text-[9px] tracking-[0.22em] text-muted-foreground">
                    {event.status}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight">
                  {event.name}
                </h3>
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 font-mono text-[10px] tracking-[0.18em]">
                  <div>
                    <dt className="text-muted-foreground/70">DATE</dt>
                    <dd className="mt-1 text-foreground">{event.date ?? "TBA"}</dd>
                  </div>
                  <div>
                    <dt className="text-muted-foreground/70">TIME</dt>
                    <dd className="mt-1 text-foreground">{event.time ?? "TBA"}</dd>
                  </div>
                  <div className="col-span-2">
                    <dt className="text-muted-foreground/70">LOCATION</dt>
                    <dd className="mt-1 text-foreground">{event.location ?? "TBA"}</dd>
                  </div>
                </dl>
                <p className="mt-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {event.description}
                </p>
                <div className="mt-auto pt-7">
                  <Link
                    to="/events/$eventId"
                    params={{ eventId: event.id }}
                    className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 group-hover:text-primary"
                  >
                    VIEW DETAILS
                    <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Archive */}
        <Reveal className="mt-20">
          <div className="border border-dashed border-border p-10 text-center sm:p-14">
            <p className="eyebrow">FROM THE ARCHIVE</p>
            {pastEvents.length === 0 ? (
              <>
                <p className="font-display mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  EVENT ARCHIVE
                </p>
                <p className="mt-3 font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
                  COMING SOON.
                </p>
              </>
            ) : (
              <ul className="mt-8 space-y-6 text-left">
                {pastEvents.map((event) => (
                  <li key={event.name} className="border-b border-border pb-6">
                    <p className="font-display text-xl font-bold">{event.name}</p>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.2em] text-muted-foreground">
                      {event.year} {event.date ? `· ${event.date}` : ""}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">{event.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 06 / TEAM TEASER ---------------- */

function TeamTeaser() {
  return (
    <section
      id="team"
      aria-labelledby="team-teaser-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="06" label="TEAM" />
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2
              id="team-teaser-heading"
              className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
            >
              THE PEOPLE
              <br />
              BEHIND CPC<span className="text-primary">.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="max-w-md">
            <p className="text-base leading-relaxed text-muted-foreground">
              A student team building the community, experiences and initiatives
              that define CPC.
            </p>
            <Link
              to="/team"
              className="group mt-7 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              MEET THE TEAM
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 07 / MENTORS TEASER ---------------- */

function MentorsTeaser() {
  return (
    <section
      id="mentors"
      aria-labelledby="mentors-teaser-heading"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="07" label="MENTORS" />
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2
              id="mentors-teaser-heading"
              className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
            >
              GUIDANCE BEYOND
              <br />
              THE CLASSROOM<span className="text-primary">.</span>
            </h2>
          </Reveal>
          <Reveal delay={140} className="max-w-md">
            <p className="text-base leading-relaxed text-muted-foreground">
              The people who support, guide and help shape the CPC community.
            </p>
            <Link
              to="/mentors"
              className="group mt-7 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              MEET THE MENTORS
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------------- 08 / CONNECT ---------------- */

function ConnectSection() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface"
    >
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -bottom-1/3 left-1/2 h-[60vh] w-[60vw] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.75 0.125 62 / 20%), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
        <SectionHead num="08" label="CONNECT" />
        <Reveal>
          <h2
            id="connect-heading"
            className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] font-black tracking-tight font-expanded"
          >
            BE PART
            <br />
            OF CPC<span className="text-primary">.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Whether you're discovering competitive programming for the first time
            or already immersed in the world of algorithms, CPC is a community
            built around curiosity, competition and collaboration.
          </p>
        </Reveal>
        <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
          {joinUrl ? (
            <a
              href={joinUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-primary-foreground transition-colors duration-300 hover:bg-foreground hover:text-background"
            >
              JOIN CPC
              <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ) : (
            <span className="inline-flex cursor-not-allowed items-center gap-3 bg-primary/15 px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-primary">
              JOIN CPC
              <span className="border border-primary/40 px-2 py-0.5 text-[9px]">SOON</span>
            </span>
          )}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 border border-border px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            CONNECT WITH US
          </a>
        </Reveal>

        <Reveal delay={320} className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {socialLinks.map((social) =>
            social.href ? (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
              >
                {social.label.toUpperCase()}
                <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : (
              <span
                key={social.label}
                className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.22em] text-muted-foreground/60"
                title="Official link coming soon"
              >
                {social.label.toUpperCase()}
                <span className="text-[9px] text-primary/70">TBA</span>
              </span>
            ),
          )}
        </Reveal>

        {/* Contact */}
        <Reveal delay={380}>
          <address
            id="contact"
            className="mt-20 grid gap-10 border-t border-border pt-12 not-italic sm:grid-cols-3"
          >
            <div>
              <p className="eyebrow">THE CLUB</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                {clubInfo.name}
                <br />
                {clubInfo.university}
              </p>
            </div>
            <div>
              <p className="eyebrow">EMAIL</p>
              <p className="mt-4 font-mono text-sm tracking-[0.1em] text-muted-foreground">
                {contactInfo.email ?? "TBA"}
              </p>
            </div>
            <div>
              <p className="eyebrow">LOCATION</p>
              <p className="mt-4 font-mono text-sm tracking-[0.1em] text-muted-foreground">
                {contactInfo.location ?? "TBA"}
              </p>
            </div>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
