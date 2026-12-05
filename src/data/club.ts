/**
 * ============================================================
 *  CPC — CONTENT SOURCE OF TRUTH
 * ------------------------------------------------------------
 *  All official website content lives in this file.
 *  Sourced directly from the official CPC PPT & Report.
 *
 *  RULES:
 *  - Never invent names, dates, roles, stats or links.
 *  - Use `null` / "TBA" where official information is pending.
 *  - No Interview Prep references.
 * ============================================================
 */

export const clubInfo = {
  name: "Competitive Programming Club",
  shortName: "CPC",
  university: "Visvesvaraya Technological University",
  universityShort: "VTU",
  officialLogoUrl: "/cpc-logo.png",
  tagline: ["THINK.", "CODE.", "COMPETE."] as const,
  intro:
    "A student-driven technical community built around problem solving, algorithmic thinking, competitive programming, collaboration and technical excellence.",
  about:
    "The Competitive Programming Club (CPC) is a student-driven technical community focused on cultivating algorithmic thinking, problem solving, competitive programming, and technical excellence at Visvesvaraya Technological University. CPC supports students from beginners learning programming fundamentals through advanced programmers preparing for major competitive programming competitions such as ICPC.",
};

export const aboutKeywords = [
  "PROBLEM SOLVING",
  "COMPETITION",
  "COLLABORATION",
  "EXCELLENCE",
] as const;

export const coreValuesWithExplanations = [
  {
    num: "01",
    title: "PROBLEM SOLVING",
    description:
      "Cultivating analytical intuition, data structures mastery, and algorithm decomposition techniques.",
  },
  {
    num: "02",
    title: "COMPETITION",
    description:
      "Testing knowledge under speed and accuracy constraints to build resilience and competitive readiness.",
  },
  {
    num: "03",
    title: "COLLABORATION",
    description:
      "Peer-to-peer learning, team contests, open technical discussions, and collaborative debugging sessions.",
  },
  {
    num: "04",
    title: "EXCELLENCE",
    description:
      "Striving toward long-term technical mastery and representing VTU at national and international contests like ICPC.",
  },
] as const;

export const missionPillars = [
  { num: "01", title: "STRUCTURED LEARNING", desc: "Progressive tracks from fundamentals to advanced algorithmic topics." },
  { num: "02", title: "COMPETITIVE EXCELLENCE", desc: "Rigorous contest practice, speed rounds, and algorithmic sprints." },
  { num: "03", title: "TEAMWORK & COLLABORATION", desc: "Peer problem-solving sessions, code reviews, and group challenges." },
  { num: "04", title: "MENTORSHIP & KNOWLEDGE SHARING", desc: "Guidance from experienced programmers, faculty, and industry mentors." },
  { num: "05", title: "COMPETITION READINESS", desc: "Targeted preparation for ICPC, major coding marathons, and university contests." },
  { num: "06", title: "CAREER DEVELOPMENT", desc: "Deep technical grounding in algorithms and data structures." },
  { num: "07", title: "LONG-TERM EXCELLENCE", desc: "Building a sustainable competitive programming culture at VTU." },
] as const;

export const visionText =
  "To build a thriving competitive programming ecosystem at Visvesvaraya Technological University where curiosity becomes capability, competition drives growth, and students are encouraged to pursue excellence in problem solving — working toward representing VTU at prestigious national and international competitions, including the ICPC World Finals.";

/* ---------------- LEARNING TRACKS ---------------- */

export interface LearningTrack {
  num: string;
  id: string;
  title: string;
  subtitle: string;
  topics: string[];
}

export const learningTracks: LearningTrack[] = [
  {
    num: "01",
    id: "beginner",
    title: "BEGINNER",
    subtitle: "Foundations & Basics",
    topics: [
      "Programming Fundamentals & Syntax",
      "Basic Problem Solving Logic",
      "Introduction to Data Structures (Arrays, Strings)",
      "Foundational Searching & Sorting Algorithms",
    ],
  },
  {
    num: "02",
    id: "intermediate",
    title: "INTERMEDIATE",
    subtitle: "Data Structures & Contest Skills",
    topics: [
      "Linear & Non-Linear Data Structures",
      "Core Algorithmic Paradigms (Greedy, Two Pointers, Binary Search)",
      "Problem Breakdown & Optimization Techniques",
      "Contest-Oriented Time & Space Complexity Analysis",
    ],
  },
  {
    num: "03",
    id: "advanced",
    title: "ADVANCED",
    subtitle: "Competitive Algorithms & ICPC",
    topics: [
      "Advanced Graph Theory & Network Flow",
      "Dynamic Programming & Optimization Techniques",
      "Number Theory, Combinatorics & Mathematics",
      "Advanced CP Topics & ICPC Team Competition Preparation",
    ],
  },
];

/* ---------------- CULTURE LOOP ---------------- */

export const cultureLoopSteps = [
  { step: "01", name: "LEARN", detail: "Workshops, DSA sessions, and algorithm breakdowns" },
  { step: "02", name: "PRACTICE", detail: "Regular problem sets and peer debugging" },
  { step: "03", name: "COMPETE", detail: "Weekly practice contests and coding marathons" },
  { step: "04", name: "REVIEW", detail: "Post-contest editorials and code reviews" },
  { step: "05", name: "SHARE", detail: "Algorithms explained by members and guest sessions" },
  { step: "06", name: "IMPROVE", detail: "Continuous rating growth and competition readiness" },
] as const;

/* ---------------- CATEGORIZED ACTIVITIES (WHAT WE DO) ---------------- */

export interface ActivityCategory {
  category: string;
  items: { title: string; description: string }[];
}

export const categorizedActivities: ActivityCategory[] = [
  {
    category: "LEARN",
    items: [
      {
        title: "ALGORITHM & DSA WORKSHOPS",
        description:
          "Hands-on technical sessions covering programming logic, data structures, graph theory, and dynamic programming.",
      },
      {
        title: "PROBLEM BREAKDOWN SESSIONS",
        description:
          "Deconstructing complex algorithmic problems step-by-step into clean modular code.",
      },
    ],
  },
  {
    category: "PRACTICE",
    items: [
      {
        title: "REGULAR PRACTICE CONTESTS",
        description:
          "Curated problem sets designed to build speed, accuracy, and algorithmic endurance.",
      },
      {
        title: "CODE REVIEW & OPTIMIZATION",
        description:
          "Peer review sessions focused on time complexity, memory constraints, and idiomatic code.",
      },
    ],
  },
  {
    category: "COMPETE",
    items: [
      {
        title: "CODING MARATHONS & SPRINTS",
        description:
          "Fast-paced coding contests simulating actual competitive programming environments.",
      },
      {
        title: "ICPC & MAJOR CONTEST PREP",
        description:
          "Targeted sessions preparing student teams for regional and national competitive events.",
      },
    ],
  },
  {
    category: "CONNECT",
    items: [
      {
        title: "GUEST SPEAKER SEMINARS",
        description:
          "Interactive talks with experienced competitive programmers, software engineers, and mentors.",
      },
      {
        title: "KNOWLEDGE SHARING & COMMUNITY",
        description:
          "Member-led presentations, algorithm walkthroughs, and collaborative problem-solving groups.",
      },
    ],
  },
];

/* ---------------- EVENTS ROADMAP ---------------- */

export type EventStatus = "ONGOING" | "PLANNED" | "ROADMAP" | "UPCOMING" | "COMPLETED";

export interface ClubEvent {
  id: string;
  name: string;
  category: "MINOR" | "MAJOR" | "ANNUAL";
  type: string;
  date: string | null;
  time: string | null;
  location: string;
  description: string;
  status: EventStatus;
  registrationUrl: string | null;
  organizers: string[];
  gallery: string[];
}

export const eventRoadmap: ClubEvent[] = [
  // MINOR
  {
    id: "problem-breakdown",
    name: "PROBLEM BREAKDOWN SESSION",
    category: "MINOR",
    type: "WEEKLY SESSION",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Interactive weekly session analyzing problem decomposition, time complexity, graph traversals, dynamic programming, and edge cases for contest problems.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "best-code-of-week",
    name: "BEST CODE OF THE WEEK",
    category: "MINOR",
    type: "COMMUNITY CHALLENGE",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Recognizing the most elegant, optimal, and cleanly written algorithmic submission of the week.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "best-algo-of-week",
    name: "BEST ALGO OF THE WEEK",
    category: "MINOR",
    type: "ALGORITHM HIGHLIGHT",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Deep dive highlighting a landmark algorithm, optimization technique, or data structure paradigm.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "best-optimiser-of-week",
    name: "BEST OPTIMISER OF THE WEEK",
    category: "MINOR",
    type: "OPTIMIZATION CHALLENGE",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Celebrating member submissions achieving optimal time and space complexity under tight memory constraints.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "algo-explained-by-members",
    name: "ALGORITHM EXPLAINED BY MEMBERS",
    category: "MINOR",
    type: "MEMBER PRESENTATION",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Member-led deep dive explaining specific algorithms, graph traversal techniques, trees, or dynamic programming tricks.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "code-review-session",
    name: "CODE REVIEW SESSION",
    category: "MINOR",
    type: "PEER REVIEW",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Interactive code review sessions focusing on clean code practices, time complexity, and memory optimization.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },

  // MAJOR
  {
    id: "guest-speaker-webinar",
    name: "GUEST SPEAKER WEBINAR",
    category: "MAJOR",
    type: "WEBINAR",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Interactive online session featuring competitive programming insights and ICPC Finalist Interaction.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "guest-speaker-seminar",
    name: "GUEST SPEAKER SEMINAR",
    category: "MAJOR",
    type: "SEMINAR",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Special in-person session featuring experienced competitive programmers and software engineers sharing insights and experience.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "coding-workshops",
    name: "CODING WORKSHOPS",
    category: "MAJOR",
    type: "HANDS-ON WORKSHOP",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Comprehensive workshops covering DSA Masterclass, Advanced Algorithms, Graph Theory, and Dynamic Programming.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "coding-marathon-6hr",
    name: "6-HOUR CODING MARATHON",
    category: "MAJOR",
    type: "ENDURANCE CONTEST",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "An intensive 6-hour endurance coding marathon testing speed, accuracy, and algorithmic strategy under pressure.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "tech-quiz-championship",
    name: "TECH QUIZ CHAMPIONSHIP",
    category: "MAJOR",
    type: "ALGORITHMIC TRIVIA",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Fast-paced competitive quiz testing algorithmic concepts, data structures, and computer science logic.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "cp-awareness-freshers",
    name: "CP AWARENESS DRIVE FOR FRESHERS",
    category: "MAJOR",
    type: "ORIENTATION",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "An introductory drive welcoming new students to competitive programming, algorithmic thinking, and CPC initiatives.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },
  {
    id: "project-showcase",
    name: "PROJECT SHOWCASE",
    category: "MAJOR",
    type: "ALGORITHM PRESENTATION",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "Member showcase featuring mini research presentations on algorithms, data structure implementations, and technical projects.",
    status: "PLANNED",
    registrationUrl: null,
    organizers: [],
    gallery: [],
  },

  // ANNUAL
  {
    id: "annual-inter-college-contest",
    name: "ANNUAL INTER-COLLEGE CODING COMPETITION",
    category: "ANNUAL",
    type: "FLAGSHIP CONTEST",
    date: null,
    time: null,
    location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
    description:
      "CPC's flagship annual competition bringing together student coders from across colleges to compete for algorithmic excellence.",
    status: "PLANNED",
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

/** Historical completed events (empty until confirmed past events exist). */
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

/** Confirmed office-bearers from official CPC documentation. Photos intentionally pending. */
export const teamGroups: TeamGroup[] = [
  {
    name: "FACULTY CO-ORDINATOR",
    members: [
      {
        name: "Mrs. Chaitrali Bhandare",
        role: "Faculty Co-ordinator",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
    ],
  },
  {
    name: "LEADERSHIP",
    members: [
      {
        name: "Taki Altaf Tajuddin",
        role: "President",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Dayyan M Jamadar",
        role: "Vice-President",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Goutam Khatri",
        role: "General Secretary",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Kalpesh Raikar",
        role: "General Secretary",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Muhammad Husain Inamdar",
        role: "Treasurer",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Talha Inamdar",
        role: "Treasurer",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
    ],
  },
  {
    name: "TECHNICAL & CONTESTS",
    members: [
      {
        name: "Preetam Malawade",
        role: "Technical Division Captain",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
      {
        name: "Dikshita Kullolli",
        role: "Contest Coordinator",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
    ],
  },
  {
    name: "COMMUNITY & MEDIA",
    members: [
      {
        name: "Mohammad Sadiq Madiwale",
        role: "Social Media and PR",
        bio: null,
        photo: null,
        linkedin: null,
        github: null,
        email: null,
      },
    ],
  },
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

/** Confirmed CPC Mentors. */
export const mentorGroups: MentorGroup[] = [
  {
    name: "CONFIRMED MENTORS",
    mentors: [
      {
        name: "Ishant Pathak",
        designation: "Competitive Programming Mentor",
        affiliation: "VTU",
        intro: "600+ Problems Solved | 1,592 Rating | Top 25.34%",
        photo: null,
        linkedin: null,
      },
      {
        name: "Mahan Singh",
        designation: "Competitive Programming Mentor",
        affiliation: "VTU",
        intro: "Ex-Intern @ IIT (BHU) Varanasi | Knight @ LeetCode — Max 1942 | Pupil @ Codeforces",
        photo: null,
        linkedin: null,
      },
      {
        name: "Sandeep Karne",
        designation: "Competitive Programming Mentor",
        affiliation: "VTU",
        intro: "Software Engineer @ Virtusa | Competitive Programmer | 1000+ DSA Problems Solved | 2000+ Max LeetCode Rating",
        photo: null,
        linkedin: null,
      },
      {
        name: "Vaibhav Raj Singh",
        designation: "Competitive Programming Mentor",
        affiliation: "VTU",
        intro: "Competitive Programmer | Software Developer | 1000+ LeetCode Problems Solved | Strong DSA / Competitive Programming Focus",
        photo: null,
        linkedin: null,
      },
      {
        name: "Ryan Yuen",
        designation: "Maths Mentor",
        affiliation: "VTU",
        intro: "MEXT Scholar 2025 in Applied Mathematics | MS Applied Mathematics @ Waseda University",
        photo: null,
        linkedin: null,
      },
      {
        name: "Yash Koparde",
        designation: "Competitive Programming Mentor",
        affiliation: "VTU",
        intro: "300 @ LeetCode | Intern @ Axlero | NIT Silchar 26",
        photo: null,
        linkedin: null,
      },
      {
        name: "Advika Gurav",
        designation: "CPC-Mentor",
        affiliation: "VTU",
        intro: null,
        photo: null,
        linkedin: null,
      },
    ],
  },
];

/* ---------------- SOCIAL & CONTACT ---------------- */

export interface SocialLink {
  label: string;
  href: string | null;
}

export const socialLinks: SocialLink[] = [
  { label: "Instagram", href: "https://www.instagram.com/cpc.vtu" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/competitive-programming-club-vtu/" },
  { label: "WhatsApp", href: "https://chat.whatsapp.com/Ha0jj2kgbzmGaYrPTcDu5f" },
];

export const contactInfo = {
  email: "cpclub.vtu@gmail.com",
  location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
};

/** Official public registration Form URL */
export const joinUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLScFBb0fcrqpnAmhNlPxvdJuLs-aektiPrKmbLULimk9WNGjTQ/viewform";

export const meetingScheduleNotice = "Schedule will be announced by the team.";

export const discordAccessNote =
  "Discord access is provided to selected CPC members after the entrance assessment.";
