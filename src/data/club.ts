/**
 * ============================================================
 *  CPC — CONTENT SOURCE OF TRUTH
 * ------------------------------------------------------------
 *  All editable website content lives in this file.
 *  To update the site (events, team, mentors, links, contact),
 *  edit the structures below — no UI changes are required.
 *
 *  A future backend/CMS can replace these exports with
 *  fetched data of the same shape.
 *
 *  RULES:
 *  - Never invent names, dates, roles or links.
 *  - Use `null` / "TBA" where official information is pending.
 * ============================================================
 */

export const clubInfo = {
  name: "Competitive Programming Club",
  shortName: "CPC",
  university: "Visvesvaraya Technological University",
  universityShort: "VTU",
  tagline: ["THINK.", "CODE.", "COMPETE."] as const,
  intro:
    "A student-driven technical community built around problem solving, competitive programming, collaboration and technical excellence.",
  about:
    "The Competitive Programming Club is a student-driven technical community focused on cultivating algorithmic thinking, problem solving, competition and collaboration at Visvesvaraya Technological University.",
};

export const aboutKeywords = [
  "PROBLEM SOLVING",
  "COMPETITION",
  "COLLABORATION",
  "EXCELLENCE",
] as const;

export const mission =
  "To cultivate a strong culture of algorithmic thinking and competitive programming by creating opportunities for students to learn, collaborate, compete and challenge themselves.";

export const vision =
  "To build a thriving competitive programming ecosystem at VTU where curiosity becomes capability, competition drives growth and students are encouraged to pursue excellence in problem solving.";

/* ---------------- ACTIVITIES ---------------- */

export interface Activity {
  title: string;
  description: string;
}

export const activities: Activity[] = [
  {
    title: "COMPETITIVE PROGRAMMING",
    description:
      "Contests and programming activities that encourage algorithmic problem solving.",
  },
  {
    title: "WORKSHOPS",
    description:
      "Technical sessions around programming, algorithms and related concepts.",
  },
  {
    title: "CODING EVENTS",
    description:
      "Programming challenges, collaborative events and competitions.",
  },
  {
    title: "COMPETITION PREPARATION",
    description:
      "Activities supporting students interested in major competitive programming competitions.",
  },
  {
    title: "COMMUNITY",
    description:
      "Creating a community where students can collaborate, exchange ideas and grow together.",
  },
  {
    title: "MENTORSHIP",
    description:
      "Connecting students with experienced programmers, mentors and technical communities.",
  },
];

/* ---------------- EVENTS ---------------- */

export type EventStatus = "UPCOMING" | "REGISTRATION OPEN" | "COMPLETED";

export interface ClubEvent {
  /** URL-safe unique id, used by /events/:id */
  id: string;
  name: string;
  type: string;
  /** ISO date string, or null while TBA */
  date: string | null;
  time: string | null;
  location: string | null;
  description: string;
  status: EventStatus;
  /** External registration link, or null until open */
  registrationUrl: string | null;
  /** Only rendered when non-empty */
  organizers: string[];
  /** Image URLs — only rendered when non-empty */
  gallery: string[];
}

/**
 * PLACEHOLDER EVENTS — names/types are illustrative planning slots
 * supplied by the club. Dates, times and venues are TBA until the
 * club publishes official details.
 */
export const upcomingEvents: ClubEvent[] = [
  {
    id: "cpc-inauguration",
    name: "CPC INAUGURATION",
    type: "CEREMONY",
    date: null,
    time: null,
    location: null,
    description:
      "The official launch of the Competitive Programming Club at VTU — an introduction to the club, its mission, and the community it aims to build.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "cpc-weekly",
    name: "CPC WEEKLY",
    type: "CODING CONTEST",
    date: null,
    time: null,
    location: null,
    description:
      "A recurring practice contest for members to sharpen algorithmic problem solving in a competitive setting.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "algorithmic-sprint",
    name: "ALGORITHMIC SPRINT",
    type: "CODING CONTEST",
    date: null,
    time: null,
    location: null,
    description:
      "A fast-paced algorithmic challenge focused on speed, accuracy and clever problem decomposition.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "icpc-preparation-session",
    name: "ICPC PREPARATION SESSION",
    type: "PREPARATION",
    date: null,
    time: null,
    location: null,
    description:
      "A guided session for students interested in preparing for ICPC-style team competitions.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "coding-workshop",
    name: "CODING WORKSHOP",
    type: "WORKSHOP",
    date: null,
    time: null,
    location: null,
    description:
      "A hands-on technical workshop covering programming and algorithmic concepts, from fundamentals upward.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "freshers-challenge",
    name: "FRESHERS CHALLENGE",
    type: "COMPETITION",
    date: null,
    time: null,
    location: null,
    description:
      "An introductory challenge welcoming new students into competitive programming — no prior experience required.",
    status: "UPCOMING",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
];

export interface PastEvent {
  name: string;
  year: string;
  date: string | null;
  description: string;
  photos: string[];
}

/** Empty until the club supplies real archive material. */
export const pastEvents: PastEvent[] = [];

/* ---------------- TEAM ---------------- */

export interface TeamMember {
  name: string;
  role: string;
  bio: string | null;
  photo: string | null;
  linkedin: string | null;
  github: string | null;
  email: string | null;
}

export interface TeamGroup {
  name: string;
  members: TeamMember[];
}

/**
 * The official roster has not been published yet.
 * Add real members here once supplied — groups can be
 * renamed, reordered or extended freely.
 */
export const teamGroups: TeamGroup[] = [
  { name: "LEADERSHIP", members: [] },
  { name: "TECHNICAL", members: [] },
  { name: "EVENTS", members: [] },
  { name: "COMMUNITY", members: [] },
  { name: "DESIGN", members: [] },
];

/* ---------------- MENTORS ---------------- */

export interface Mentor {
  name: string;
  designation: string;
  affiliation: string;
  intro: string | null;
  photo: string | null;
  linkedin: string | null;
}

export interface MentorGroup {
  name: string;
  mentors: Mentor[];
}

/**
 * Mentor announcements are pending. Only categories with
 * entries are rendered — add confirmed mentors here.
 */
export const mentorGroups: MentorGroup[] = [
  { name: "FACULTY MENTORS", mentors: [] },
  { name: "ALUMNI MENTORS", mentors: [] },
  { name: "INDUSTRY MENTORS", mentors: [] },
  { name: "TECHNICAL ADVISORS", mentors: [] },
];

/* ---------------- SOCIAL & CONTACT ---------------- */

export interface SocialLink {
  label: string;
  /** null until the official URL is supplied */
  href: string | null;
}

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: null },
  { label: "LinkedIn", href: null },
  { label: "Instagram", href: null },
  { label: "Discord", href: null },
  { label: "WhatsApp", href: null },
];

export const contactInfo = {
  email: null as string | null,
  location: null as string | null,
};

/** Registration / membership interest link — null until supplied. */
export const joinUrl: string | null = null;
