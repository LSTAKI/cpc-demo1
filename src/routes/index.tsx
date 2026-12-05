import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, ChevronRight, Volume2 } from "lucide-react";
import { useState } from "react";
import { ChapterNav, type Chapter } from "@/components/ChapterNav";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { MagneticButton } from "@/components/MagneticButton";
import {
  categorizedActivities,
  clubInfo,
  contactInfo,
  coreValuesWithExplanations,
  cultureLoopSteps,
  discordAccessNote,
  joinUrl,
  learningTracks,
  meetingScheduleNotice,
  missionPillars,
  socialLinks,
  visionText,
  type ClubEvent,
  type MentorGroup,
  type TeamGroup,
} from "@/data/club";
import {
  getPublicAnnouncements,
  getPublicEvents,
  getPublicMentors,
  getPublicTeam,
  getSiteSettings,
  type AnnouncementRecord,
} from "@/lib/cms";

export const Route = createFileRoute("/")({
  loader: async () => {
    const [events, team, mentors, announcements, settings] = await Promise.all([
      getPublicEvents(),
      getPublicTeam(),
      getPublicMentors(),
      getPublicAnnouncements(),
      getSiteSettings(),
    ]);
    return { events, team, mentors, announcements, settings };
  },
  head: () => ({
    meta: [
      { title: "CPC — Competitive Programming Club | VTU" },
      {
        name: "description",
        content:
          "Official website of the Competitive Programming Club at Visvesvaraya Technological University — cultivating algorithmic thinking, problem solving, competitive programming, collaboration and technical excellence.",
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
  { id: "learning", num: "04", label: "LEARNING" },
  { id: "culture", num: "05", label: "CULTURE" },
  { id: "activities", num: "06", label: "ACTIVITIES" },
  { id: "events", num: "07", label: "EVENTS" },
  { id: "team", num: "08", label: "TEAM" },
  { id: "mentors", num: "09", label: "MENTORS" },
  { id: "connect", num: "10", label: "JOIN" },
];

function HomePage() {
  const { events, team, mentors, announcements } = Route.useLoaderData();

  return (
    <main className="bg-background overflow-x-hidden">
      {announcements && announcements.length > 0 && (
        <div className="bg-primary/10 border-b border-primary/30 py-2.5 px-4 font-mono text-xs text-primary flex items-center justify-center gap-3 text-center sticky top-0 z-30 backdrop-blur-md">
          <Volume2 className="size-4 shrink-0 animate-pulse text-primary" />
          <span>
            <strong className="uppercase font-bold tracking-wider">{announcements[0].title}:</strong>{" "}
            {announcements[0].content}
          </span>
          {announcements[0].link_url && (
            <a
              href={announcements[0].link_url}
              target="_blank"
              rel="noreferrer"
              className="underline hover:text-foreground font-semibold inline-flex items-center gap-1"
            >
              LEARN MORE <ArrowUpRight className="size-3" />
            </a>
          )}
        </div>
      )}
      <ChapterNav chapters={CHAPTERS} />
      <Hero />
      <AboutSection />
      <MissionSection />
      <VisionSection />
      <LearningSection />
      <CultureSection />
      <ActivitiesSection />
      <EventsSection events={events} />
      <TeamTeaser teamGroups={team} />
      <MentorsTeaser mentorGroups={mentors} />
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
      className="grain relative flex min-h-svh flex-col overflow-hidden transition-all duration-700"
    >
      {/* Background ambient glows */}
      <div
        aria-hidden="true"
        className="animate-drift absolute -top-1/4 left-1/2 h-[70vh] w-[70vw] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.56 0.21 258 / 28%), transparent 65%)",
        }}
      />
      <div
        aria-hidden="true"
        className="animate-drift-slow absolute right-[-10%] bottom-[-20%] h-[50vh] w-[50vw] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.78 0.14 218 / 22%), transparent 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 45%, transparent 50%, var(--color-background) 100%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-28 pb-16 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_0.75fr]">
          <div>
            <Reveal delay={100}>
              <div className="flex items-center gap-3.5">
                <img
                  src={clubInfo.officialLogoUrl}
                  alt="CPC Official Brand Logo"
                  className="h-11 w-11 rounded-full object-cover ring-1 ring-primary/45 shadow-[0_0_20px_rgba(43,149,255,0.28)] sm:h-12 sm:w-12 lg:hidden"
                />
                <p className="eyebrow flex items-center gap-2 text-xs sm:text-sm">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-cpc-cyan shadow-[0_0_8px_var(--cpc-cyan)]" aria-hidden="true" />
                  {clubInfo.university.toUpperCase()}
                </p>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <h1 className="mt-8">
                <span className="font-display block text-[clamp(4.2rem,15vw,12rem)] leading-[0.85] font-black tracking-tighter font-expanded">
                  CPC
                </span>
                <span className="font-display mt-4 block text-[clamp(1.3rem,3.6vw,2.7rem)] leading-[1.05] font-extrabold tracking-tight text-muted-foreground">
                  COMPETITIVE
                  <br />
                  PROGRAMMING
                  <br />
                  <span className="text-foreground">CLUB</span>
                </span>
              </h1>
            </Reveal>

            <Reveal delay={320}>
              <p
                aria-label={clubInfo.tagline.join(" ")}
                className="font-display mt-10 text-[clamp(1.5rem,4.2vw,3rem)] leading-none font-black tracking-tight"
              >
                {clubInfo.tagline.map((word, i) => (
                  <span
                    key={word}
                    aria-hidden="true"
                    className={i === 1 ? "text-outline-cobalt mr-4 inline-block text-primary" : "mr-4 inline-block"}
                  >
                    {word}
                  </span>
                ))}
              </p>
            </Reveal>

            <Reveal delay={420}>
              <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                {clubInfo.intro}
              </p>
            </Reveal>

            <Reveal delay={520} className="mt-10 flex flex-wrap items-center gap-4">
              <MagneticButton href="#club" variant="primary">
                DISCOVER CPC
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
              <MagneticButton href={joinUrl} target="_blank" rel="noreferrer" variant="secondary">
                JOIN CPC
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </MagneticButton>
            </Reveal>
          </div>

          <Reveal delay={280} className="hidden items-center justify-center lg:flex">
            <div className="relative flex items-center justify-center">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-full opacity-55 blur-2xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(43, 149, 255, 0.35) 0%, rgba(56, 189, 248, 0.14) 45%, transparent 72%)",
                }}
              />
              <div className="relative rounded-full border border-primary/30 bg-surface/50 p-3 shadow-[0_0_60px_rgba(43,149,255,0.22)] backdrop-blur-sm">
                <img
                  src={clubInfo.officialLogoUrl}
                  alt="CPC Official Brand Emblem"
                  className="h-72 w-72 rounded-full object-cover ring-1 ring-cpc-cyan/35 xl:h-84 xl:w-84"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <Reveal delay={620} className="relative z-10 flex justify-center pb-8">
        <a
          href="#club"
          className="flex flex-col items-center gap-3 text-muted-foreground transition-colors hover:text-foreground"
        >
          <span className="font-mono text-[9px] tracking-[0.35em]">SCROLL TO EXPLORE</span>
          <span className="animate-scroll-hint block h-10 w-px bg-current" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
}

/* ---------------- 01 / THE CLUB ---------------- */

function AboutSection() {
  return (
    <section id="club" aria-labelledby="club-heading" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="01" label="THE CLUB" />
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <h2
                id="club-heading"
                className="font-display text-[clamp(2.5rem,6.5vw,5.2rem)] leading-[0.95] font-black tracking-tight font-expanded"
              >
                MORE THAN
                <br />A CLUB<span className="text-cpc-cyan">.</span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
                {clubInfo.about}
              </p>
            </Reveal>
            <Reveal delay={220} className="mt-8 grid grid-cols-2 gap-4 border-t border-border/80 pt-6">
              <div>
                <p className="eyebrow">CORE FOCUS</p>
                <p className="mt-2 text-sm text-foreground">Data Structures & Algorithms</p>
              </div>
              <div>
                <p className="eyebrow">COMPETITION READINESS</p>
                <p className="mt-2 text-sm text-foreground">ICPC & Global Contests</p>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <p className="eyebrow mb-6">CORE PILLARS</p>
            </Reveal>
            <ul className="flex flex-col gap-4" aria-label="Core values">
              {coreValuesWithExplanations.map((val, i) => (
                <Reveal as="li" key={val.title} delay={i * 80}>
                  <div className="group border border-border/80 bg-surface/60 p-6 transition-all duration-500 hover:border-primary/60 hover:bg-surface-raised">
                    <div className="flex items-baseline justify-between">
                      <h3 className="font-display text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-2xl">
                        {val.title}
                      </h3>
                      <span className="font-mono text-[10px] tracking-[0.3em] text-primary">
                        {val.num}
                      </span>
                    </div>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                      {val.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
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
        className="font-display text-outline pointer-events-none absolute -top-8 left-0 text-[clamp(7rem,24vw,20rem)] leading-none font-black tracking-tighter opacity-40 select-none font-expanded"
      >
        MISSION
      </span>
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="02" label="MISSION" />
        <Reveal>
          <h2
            id="mission-heading"
            className="font-display max-w-4xl text-[clamp(2.2rem,5.5vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
          >
            CULTIVATING
            <br />
            EXCELLENCE<span className="text-primary">.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {missionPillars.map((pillar, i) => {
            const isFinalSpan =
              i === missionPillars.length - 1 && missionPillars.length % 3 === 1;
            return (
              <Reveal
                key={pillar.num}
                delay={(i % 3) * 70}
                className={
                  isFinalSpan
                    ? "bg-background sm:col-span-2 lg:col-span-3"
                    : "bg-background"
                }
              >
                <div
                  className={
                    isFinalSpan
                      ? "group flex h-full flex-col justify-between gap-4 p-7 transition-colors duration-500 hover:bg-surface-raised lg:flex-row lg:items-center lg:px-9 lg:py-8"
                      : "group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface-raised"
                  }
                >
                  <div
                    className={
                      isFinalSpan
                        ? "flex flex-col lg:flex-row lg:items-baseline lg:gap-5"
                        : ""
                    }
                  >
                    <span className="font-mono text-[10px] tracking-[0.3em] text-primary">
                      {pillar.num}
                    </span>
                    <h3
                      className={
                        isFinalSpan
                          ? "font-display mt-4 text-lg font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary lg:mt-0 lg:text-xl"
                          : "font-display mt-4 text-lg font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary"
                      }
                    >
                      {pillar.title}
                    </h3>
                  </div>
                  <p
                    className={
                      isFinalSpan
                        ? "text-xs leading-relaxed text-muted-foreground lg:text-sm"
                        : "mt-3 text-xs leading-relaxed text-muted-foreground"
                    }
                  >
                    {pillar.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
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
        className="font-display text-outline pointer-events-none absolute right-0 -bottom-10 text-[clamp(7rem,24vw,20rem)] leading-none font-black tracking-tighter opacity-40 select-none font-expanded"
      >
        VISION
      </span>
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-44">
        <SectionHead num="03" label="VISION" />
        <Reveal>
          <h2
            id="vision-heading"
            className="font-display max-w-5xl text-[clamp(1.8rem,4.5vw,3.6rem)] leading-[1.12] font-extrabold tracking-tight"
          >
            {visionText}
          </h2>
        </Reveal>
        <Reveal delay={160} className="mt-12">
          <div className="inline-flex items-center gap-3 border border-border bg-surface/80 px-6 py-3 font-mono text-xs tracking-[0.2em] text-primary">
            <span className="h-2 w-2 rounded-full bg-cpc-cyan animate-pulse" />
            TARGET: ICPC REGIONALS & WORLD FINALS REPRESENTATION
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 04 / LEARNING TRACKS ---------------- */

function LearningSection() {
  const [activeTrack, setActiveTrack] = useState<string>("beginner");

  const current = learningTracks.find((t) => t.id === activeTrack) ?? learningTracks[0]!;

  return (
    <section
      id="learning"
      aria-labelledby="learning-heading"
      className="scroll-mt-20 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="04" label="LEARNING TRACKS" />
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="learning-heading"
                className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
              >
                STRUCTURED
                <br />
                PROGRESSION<span className="text-primary">.</span>
              </h2>
              <p className="mt-4 max-w-lg text-base text-muted-foreground">
                A structured path from programming fundamentals to advanced competitive problem solving.
              </p>
            </div>

            {/* Track Selector Buttons */}
            <div className="flex flex-wrap gap-2 border border-border bg-background p-1.5" role="tablist" aria-label="Learning track selector">
              {learningTracks.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTrack === t.id}
                  onClick={() => setActiveTrack(t.id)}
                  className={`px-5 py-2.5 font-mono text-[11px] tracking-[0.2em] transition-all duration-300 ${
                    activeTrack === t.id
                      ? "bg-primary text-primary-foreground font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {t.num} — {t.title}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Selected Track Details */}
        <Reveal delay={140} className="mt-12">
          <div className="border border-border bg-background p-8 sm:p-12 transition-all duration-500">
            <div className="flex items-center justify-between border-b border-border pb-6">
              <div>
                <span className="font-mono text-xs tracking-[0.3em] text-primary">
                  TRACK {current.num}
                </span>
                <h3 className="font-display mt-2 text-3xl font-extrabold tracking-tight">
                  {current.title}
                </h3>
                <p className="mt-1 font-mono text-xs tracking-[0.18em] text-muted-foreground">
                  {current.subtitle}
                </p>
              </div>
            </div>

            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {current.topics.map((topic, i) => (
                <li key={topic} className="flex items-start gap-3 border border-border/60 bg-surface/40 p-4">
                  <span className="font-mono text-xs tracking-[0.2em] text-primary mt-0.5">
                    0{i + 1}
                  </span>
                  <span className="text-sm font-medium text-foreground">{topic}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 05 / CULTURE ---------------- */

function CultureSection() {
  return (
    <section
      id="culture"
      aria-labelledby="culture-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="05" label="CULTURE" />
        <Reveal>
          <h2
            id="culture-heading"
            className="font-display max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
          >
            PEER LEARNING
            <br />& COLLABORATION<span className="text-cpc-cyan">.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            CPC is built around continuous feedback loops: open discussions, code reviews, post-contest editorials, collaborative virtual contests, and member-led algorithm sessions.
          </p>
        </Reveal>

        {/* Scroll-Driven Culture Loop Steps */}
        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {cultureLoopSteps.map((item, i) => (
            <Reveal key={item.step} delay={i * 70} className="bg-background">
              <div className="group relative flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface-raised">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.3em] text-primary">
                    STEP {item.step}
                  </span>
                  <ChevronRight className="size-4 text-muted-foreground/50 transition-transform group-hover:translate-x-1 group-hover:text-primary" />
                </div>
                <h3 className="font-display mt-6 text-2xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {item.name}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {item.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 06 / WHAT WE DO ---------------- */

function ActivitiesSection() {
  return (
    <section
      id="activities"
      aria-labelledby="activities-heading"
      className="scroll-mt-20 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="06" label="WHAT WE DO" />
        <Reveal>
          <h2
            id="activities-heading"
            className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
          >
            ACTIVITIES &
            <br />
            INITIATIVES<span className="text-primary">.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {categorizedActivities.map((cat, catIndex) => (
            <Reveal key={cat.category} delay={catIndex * 100}>
              <div className="border border-border bg-background p-8 h-full">
                <div className="flex items-center gap-3 border-b border-border pb-4">
                  <span className="font-mono text-xs tracking-[0.3em] text-primary">
                    0{catIndex + 1}
                  </span>
                  <h3 className="font-mono text-xs tracking-[0.3em] text-foreground font-bold">
                    {cat.category}
                  </h3>
                </div>
                <ul className="mt-6 space-y-6">
                  {cat.items.map((act) => (
                    <li key={act.title} className="group border-b border-border/50 pb-5 last:border-b-0 last:pb-0">
                      <h4 className="font-display text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                        {act.title}
                      </h4>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {act.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 07 / EVENTS ---------------- */

function EventsSection({ events }: { events: ClubEvent[] }) {
  const eventRoadmap = events;

  return (
    <section id="events" aria-labelledby="events-heading" className="scroll-mt-20 border-t border-border">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="07" label="EVENTS ROADMAP" />
        <Reveal>
          <h2
            id="events-heading"
            className="font-display max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[0.98] font-black tracking-tight font-expanded"
          >
            EVENT & CONTEST
            <br />
            ROADMAP<span className="text-primary">.</span>
          </h2>
        </Reveal>
        <Reveal delay={120}>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground">
            Weekly practice sessions, major workshops, coding marathons, and annual competitions. Official schedules and venues are announced by the CPC team.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {eventRoadmap.map((event, i) => (
            <Reveal key={event.id} delay={(i % 3) * 80} className="bg-background">
              <article className="group flex h-full flex-col p-7 transition-colors duration-500 hover:bg-surface-raised">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] tracking-[0.28em] text-primary">
                    {event.category} — {event.type}
                  </span>
                  <span className="border border-border px-2 py-1 font-mono text-[9px] tracking-[0.22em] text-muted-foreground">
                    {event.status}
                  </span>
                </div>
                <h3 className="font-display mt-6 text-2xl leading-tight font-extrabold tracking-tight">
                  {event.name}
                </h3>
                <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-[10px] tracking-[0.18em]">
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
                    <dd className="mt-1 text-foreground">{event.location}</dd>
                  </div>
                </dl>
                <p className="mt-5 line-clamp-3 text-xs leading-relaxed text-muted-foreground">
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

        {/* Event Archive Teaser */}
        <Reveal className="mt-16">
          <div className="border border-dashed border-border p-8 sm:p-12 text-center flex flex-col items-center">
            <p className="eyebrow">HISTORICAL RECAPS</p>
            <h3 className="font-display mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              EVENT ARCHIVE
            </h3>
            <p className="mt-2 text-xs text-muted-foreground max-w-md">
              Past completed contests, winning solutions, and event galleries will be published here.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[10px] tracking-[0.24em] text-muted-foreground">
              ARCHIVE RECORDS PENDING
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- 08 / TEAM TEASER ---------------- */

function TeamTeaser({ teamGroups }: { teamGroups: TeamGroup[] }) {
  const facultyMembers =
    teamGroups.find((g) => g.name.toUpperCase().includes("FACULTY"))?.members ?? [];
  const leadership =
    (
      teamGroups.find((g) => g.name.toUpperCase() === "LEADERSHIP") ??
      teamGroups.find((g) => !g.name.toUpperCase().includes("FACULTY"))
    )?.members ?? [];

  return (
    <section
      id="team"
      aria-labelledby="team-teaser-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="08" label="THE TEAM" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
              Faculty guidance and confirmed student office-bearers driving the competitive programming community, events, and technical initiatives at VTU.
            </p>
            <Link
              to="/team"
              className="group mt-6 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              MEET THE TEAM
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Faculty Co-ordinator Featured Banner */}
        {facultyMembers.length > 0 && (
          <div className="mt-14 space-y-4">
            {facultyMembers.map((faculty) => (
              <Reveal key={faculty.name} className="border border-primary/35 bg-background">
                <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                  <div className="relative flex aspect-square w-28 shrink-0 items-center justify-center overflow-hidden border border-dashed border-border/80 bg-surface/40 sm:w-32">
                    {faculty.photo ? (
                      <img
                        src={faculty.photo}
                        alt={`Portrait of ${faculty.name}`}
                        className="size-full object-cover"
                      />
                    ) : (
                      <span className="font-display text-outline-cobalt text-4xl font-black font-expanded">
                        {faculty.name
                          .replace(/^(Mrs?\.|Ms\.|Dr\.|Prof\.)\s+/i, "")
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.28em] text-cpc-cyan">
                      FACULTY GUIDANCE
                    </p>
                    <h3 className="font-display mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      {faculty.name}
                    </h3>
                    <p className="mt-1.5 font-mono text-[11px] tracking-[0.24em] text-primary">
                      {faculty.role.toUpperCase()} — {clubInfo.universityShort}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        {/* Member Preview Grid */}
        <div className={`${facultyMembers.length > 0 ? "mt-6" : "mt-14"} grid gap-px border border-border bg-border sm:grid-cols-2 lg:grid-cols-3`}>
          {leadership.slice(0, 6).map((member, i) => (
            <Reveal key={member.name} delay={i * 60} className="bg-background">
              <div className="p-6">
                <div className="relative aspect-[4/5] overflow-hidden border border-dashed border-border/80 bg-surface/40 flex flex-col items-center justify-center p-4">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={`Portrait of ${member.name}`}
                      className="size-full object-cover"
                    />
                  ) : (
                    <>
                      <span className="font-display text-outline-cobalt text-5xl font-black font-expanded">
                        {member.name
                          .split(" ")
                          .map((p) => p[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <span className="mt-3 font-mono text-[9px] tracking-[0.22em] text-muted-foreground/60">
                        PHOTO PENDING
                      </span>
                    </>
                  )}
                </div>
                <h3 className="font-display mt-4 text-xl font-extrabold tracking-tight">
                  {member.name}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.24em] text-primary">
                  {member.role.toUpperCase()}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 09 / MENTORS TEASER ---------------- */

function MentorsTeaser({ mentorGroups }: { mentorGroups: MentorGroup[] }) {
  const mentors = mentorGroups[0]?.mentors ?? [];

  return (
    <section
      id="mentors"
      aria-labelledby="mentors-teaser-heading"
      className="scroll-mt-20 border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-36">
        <SectionHead num="09" label="MENTORS" />
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
              Confirmed mentors supporting, guiding, and shaping the CPC algorithmic community.
            </p>
            <Link
              to="/mentors"
              className="group mt-6 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors duration-300 hover:border-primary hover:text-primary"
            >
              MEET THE MENTORS
              <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>

        {/* Mentor Preview Grid */}
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mentors.slice(0, 6).map((mentor, i) => (
            <Reveal key={mentor.name} delay={i * 70}>
              <div className="border border-border bg-surface p-6 h-full flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-extrabold tracking-tight">
                    {mentor.name}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] tracking-[0.22em] text-primary">
                    {mentor.designation.toUpperCase()}
                  </p>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.18em] text-muted-foreground">
                    {mentor.affiliation.toUpperCase()}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- 10 / JOIN CPC ---------------- */

function ConnectSection() {
  return (
    <section
      id="connect"
      aria-labelledby="connect-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-border bg-surface"
    >
      <div
        aria-hidden="true"
        className="animate-drift pointer-events-none absolute -bottom-1/3 left-1/2 h-[60vh] w-[60vw] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.68 0.175 245 / 24%), transparent 65%)",
        }}
      />
      <div className="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 sm:py-40">
        <SectionHead num="10" label="JOIN CPC" />
        <Reveal>
          <h2
            id="connect-heading"
            className="font-display text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.95] font-black tracking-tight font-expanded"
          >
            BE PART
            <br />
            OF CPC<span className="text-cpc-cyan">.</span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            CPC welcomes VTU students of all skill levels, from beginners learning programming fundamentals to advanced competitive programmers. Register your interest below to receive club announcements.
          </p>
        </Reveal>

        {/* Public Registration Call to Action */}
        <Reveal delay={240} className="mt-10 flex flex-wrap gap-4">
          <MagneticButton href={joinUrl} target="_blank" rel="noreferrer" variant="primary">
            PUBLIC REGISTRATION FORM
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </MagneticButton>
        </Reveal>

        {/* Private Member Community & Meeting Notice */}
        <Reveal delay={300} className="mt-12 grid gap-6 sm:grid-cols-2 max-w-3xl">
          <div className="border border-border/80 bg-background p-6">
            <p className="eyebrow text-primary">PRIVATE MEMBER COMMUNITY</p>
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              {discordAccessNote}
            </p>
          </div>
          <div className="border border-border/80 bg-background p-6">
            <p className="eyebrow text-primary">MEETING SCHEDULE</p>
            <p className="mt-3 font-mono text-xs tracking-[0.15em] text-foreground font-bold">
              {meetingScheduleNotice}
            </p>
          </div>
        </Reveal>

        {/* Social Links */}
        <Reveal delay={360} className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href!}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.22em] text-muted-foreground transition-colors hover:text-primary"
            >
              {social.label.toUpperCase()}
              <ArrowUpRight className="size-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          ))}
        </Reveal>

        {/* Contact Address Block */}
        <Reveal delay={420}>
          <address
            id="contact"
            className="mt-20 grid gap-10 border-t border-border pt-12 not-italic sm:grid-cols-3"
          >
            <div>
              <p className="eyebrow">INSTITUTION</p>
              <p className="mt-4 text-sm leading-relaxed text-foreground">
                {clubInfo.name}
                <br />
                {clubInfo.university}
              </p>
            </div>
            <div>
              <p className="eyebrow">OFFICIAL EMAIL</p>
              <p className="mt-4 font-mono text-sm tracking-[0.1em] text-foreground">
                <a href={`mailto:${contactInfo.email}`} className="hover:text-primary transition-colors">
                  {contactInfo.email}
                </a>
              </p>
            </div>
            <div>
              <p className="eyebrow">LOCATION</p>
              <p className="mt-4 font-mono text-sm tracking-[0.1em] text-muted-foreground">
                {contactInfo.location}
              </p>
            </div>
          </address>
        </Reveal>
      </div>
    </section>
  );
}
