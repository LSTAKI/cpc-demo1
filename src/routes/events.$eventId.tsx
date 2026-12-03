import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getPublicEvents } from "@/lib/cms";

export const Route = createFileRoute("/events/$eventId")({
  loader: async ({ params }) => {
    const events = await getPublicEvents();
    const event = events.find((e) => e.id === params.eventId);
    if (!event) throw notFound();
    return { event };
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.event.name} — CPC Events | VTU`
          : "Event — CPC | VTU",
      },
      {
        name: "description",
        content:
          loaderData?.event.description ??
          "An event by the Competitive Programming Club at VTU.",
      },
      {
        property: "og:title",
        content: loaderData
          ? `${loaderData.event.name} — CPC | VTU`
          : "CPC Event",
      },
      {
        property: "og:description",
        content:
          loaderData?.event.description ??
          "An event by the Competitive Programming Club at VTU.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData
        ? []
        : [{ name: "robots", content: "noindex" }]),
    ],
    links: loaderData
      ? [{ rel: "canonical", href: `/events/${loaderData.event.id}` }]
      : [],
  }),
  component: EventDetailPage,
  notFoundComponent: EventNotFound,
});

function EventDetailPage() {
  const { event } = Route.useLoaderData();

  return (
    <main className="bg-background">
      <section className="grain relative overflow-hidden">
        <div
          aria-hidden="true"
          className="animate-drift pointer-events-none absolute -top-1/4 right-[-15%] h-[55vh] w-[55vw] rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(ellipse at center, oklch(0.68 0.175 245 / 24%), transparent 65%)",
          }}
        />
        <div className="relative mx-auto max-w-5xl px-5 pt-40 pb-20 sm:px-8 sm:pb-28">
          <Reveal>
            <Link
              to="/"
              hash="events"
              className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.28em] text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />
              ALL EVENTS
            </Link>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <span className="font-mono text-[11px] tracking-[0.28em] text-primary">
                {event.type}
              </span>
              <span className="border border-border px-2.5 py-1 font-mono text-[9px] tracking-[0.22em] text-muted-foreground">
                {event.status}
              </span>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <h1 className="font-display mt-6 text-[clamp(2.6rem,8vw,6rem)] leading-[0.95] font-black tracking-tight font-expanded">
              {event.name}
            </h1>
          </Reveal>

          <Reveal delay={240}>
            <dl className="mt-12 grid gap-px border border-border bg-border sm:grid-cols-3">
              {[
                { icon: CalendarDays, label: "DATE", value: event.date },
                { icon: Clock, label: "TIME", value: event.time },
                { icon: MapPin, label: "LOCATION", value: event.location },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="bg-background p-6">
                  <dt className="flex items-center gap-2 font-mono text-[10px] tracking-[0.24em] text-muted-foreground">
                    <Icon className="size-3.5 text-primary" strokeWidth={1.5} />
                    {label}
                  </dt>
                  <dd className="mt-3 font-mono text-sm tracking-[0.08em] text-foreground">
                    {value ?? "TBA"}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section aria-label="Event details" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-8 sm:py-28">
          <Reveal>
            <p className="eyebrow">ABOUT THIS EVENT</p>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-foreground sm:text-2xl">
              {event.description}
            </p>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Full schedule, venue and participation details are announced
              through official club channels closer to the event.
            </p>
          </Reveal>

          <Reveal delay={120} className="mt-12">
            {event.registrationUrl ? (
              <a
                href={event.registrationUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 bg-primary px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-primary-foreground transition-colors duration-300 hover:bg-foreground hover:text-background"
              >
                REGISTER
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : (
              <span className="inline-flex cursor-not-allowed items-center gap-3 border border-border px-7 py-3.5 font-mono text-[11px] tracking-[0.24em] text-muted-foreground">
                REGISTRATION
                <span className="border border-primary/40 px-2 py-0.5 text-[9px] text-primary">
                  OPENS SOON
                </span>
              </span>
            )}
          </Reveal>

          {event.organizers.length > 0 && (
            <Reveal delay={160} className="mt-16">
              <p className="eyebrow">ORGANIZERS</p>
              <ul className="mt-5 space-y-2">
                {event.organizers.map((organizer) => (
                  <li key={organizer} className="text-sm text-foreground">
                    {organizer}
                  </li>
                ))}
              </ul>
            </Reveal>
          )}

          {event.gallery.length > 0 && (
            <Reveal delay={200} className="mt-16">
              <p className="eyebrow">GALLERY</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {event.gallery.map((src, i) => (
                  <img
                    key={src}
                    src={src}
                    alt={`${event.name} — photo ${i + 1}`}
                    loading="lazy"
                    className="aspect-video w-full border border-border object-cover"
                  />
                ))}
              </div>
            </Reveal>
          )}
        </div>
      </section>
    </main>
  );
}

function EventNotFound() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-background px-5">
      <div className="text-center">
        <p className="eyebrow">EVENT NOT FOUND</p>
        <h1 className="font-display mt-6 text-4xl font-black tracking-tight sm:text-5xl">
          THIS EVENT DOESN'T EXIST<span className="text-primary">.</span>
        </h1>
        <p className="mt-4 text-sm text-muted-foreground">
          It may have been moved, renamed, or never announced.
        </p>
        <Link
          to="/"
          hash="events"
          className="mt-8 inline-flex items-center gap-2 border border-border px-6 py-3 font-mono text-[11px] tracking-[0.24em] text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <ArrowLeft className="size-3.5" />
          BACK TO EVENTS
        </Link>
      </div>
    </main>
  );
}
