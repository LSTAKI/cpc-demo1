import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

// Load .env.local manually
const envPath = path.resolve(process.cwd(), ".env.local");
let envVars = {};

if (fs.existsSync(envPath)) {
  const envContent = fs.readFileSync(envPath, "utf-8");
  envContent.split("\n").forEach((line) => {
    const [key, ...val] = line.split("=");
    if (key && val.length > 0) {
      envVars[key.trim()] = val.join("=").trim();
    }
  });
}

const supabaseUrl = envVars.VITE_SUPABASE_URL || envVars.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = envVars.VITE_SUPABASE_PUBLISHABLE_KEY || envVars.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const serviceRoleKey = envVars.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Supabase credentials missing in .env.local");
  process.exit(1);
}

// Use service role client if key present, otherwise standard client
const clientKey = serviceRoleKey || supabaseKey;
const supabase = createClient(supabaseUrl, clientKey);

/* --- CONFIRMED CPC DATA --- */

const TEAM_MEMBERS = [
  { name: "Mrs. Chaitrali Bhandare", role: "Faculty Co-ordinator", category: "FACULTY CO-ORDINATOR", display_order: 1 },
  { name: "Taki Altaf Tajuddin", role: "President", category: "LEADERSHIP", display_order: 2 },
  { name: "Dayyan M Jamadar", role: "Vice-President", category: "LEADERSHIP", display_order: 3 },
  { name: "Goutam Khatri", role: "General Secretary", category: "LEADERSHIP", display_order: 4 },
  { name: "Kalpesh Raikar", role: "General Secretary", category: "LEADERSHIP", display_order: 5 },
  { name: "Muhammad Husain Inamdar", role: "Treasurer", category: "LEADERSHIP", display_order: 6 },
  { name: "Talha Inamdar", role: "Treasurer", category: "LEADERSHIP", display_order: 7 },
  { name: "Preetam Malawade", role: "Technical Division Captain", category: "TECHNICAL & CONTESTS", display_order: 8 },
  { name: "Mohammad Sadiq Madiwale", role: "Social Media and PR", category: "COMMUNITY & MEDIA", display_order: 9 },
  { name: "Dikshita Kullolli", role: "Contest Coordinator", category: "TECHNICAL & CONTESTS", display_order: 10 },
];

const MENTORS = [
  {
    name: "Ishant Pathak",
    mentor_type: "Competitive Programming Mentor",
    affiliation: "VTU",
    bio: "600+ Problems Solved | 1,592 Rating | Top 25.34%",
    display_order: 1,
  },
  {
    name: "Mahan Singh",
    mentor_type: "Competitive Programming Mentor",
    affiliation: "VTU",
    bio: "Ex-Intern @ IIT (BHU) Varanasi | Knight @ LeetCode — Max 1942 | Pupil @ Codeforces",
    display_order: 2,
  },
  {
    name: "Sandeep Karne",
    mentor_type: "Competitive Programming Mentor",
    affiliation: "VTU",
    bio: "Software Engineer @ Virtusa | Competitive Programmer | 1000+ DSA Problems Solved | 2000+ Max LeetCode Rating",
    display_order: 3,
  },
  {
    name: "Vaibhav Raj Singh",
    mentor_type: "Competitive Programming Mentor",
    affiliation: "VTU",
    bio: "Competitive Programmer | Software Developer | 1000+ LeetCode Problems Solved | Strong DSA / Competitive Programming Focus",
    display_order: 4,
  },
  {
    name: "Ryan Yuen",
    mentor_type: "Maths Mentor",
    affiliation: "VTU",
    bio: "MEXT Scholar 2025 in Applied Mathematics | MS Applied Mathematics @ Waseda University",
    display_order: 5,
  },
  {
    name: "Yash Koparde",
    mentor_type: "Competitive Programming Mentor",
    affiliation: "VTU",
    bio: "300 @ LeetCode | Intern @ Axlero | NIT Silchar 26",
    display_order: 6,
  },
  {
    name: "Advika Gurav",
    mentor_type: "CPC-Mentor",
    affiliation: "VTU",
    bio: null,
    display_order: 7,
  },
];

const EVENTS = [
  // MINOR
  {
    title: "Problem Breakdown Session",
    slug: "problem-breakdown",
    category: "minor",
    status: "planned",
    short_description: "WEEKLY SESSION",
    description: "Interactive weekly session analyzing problem decomposition, time complexity, graph traversals, dynamic programming, and edge cases for contest problems.",
    display_order: 1,
  },
  {
    title: "Best Code of the Week",
    slug: "best-code-of-week",
    category: "minor",
    status: "planned",
    short_description: "COMMUNITY CHALLENGE",
    description: "Recognizing the most elegant, optimal, and cleanly written algorithmic submission of the week.",
    display_order: 2,
  },
  {
    title: "Best Algo of the Week",
    slug: "best-algo-of-week",
    category: "minor",
    status: "planned",
    short_description: "ALGORITHM HIGHLIGHT",
    description: "Deep dive highlighting a landmark algorithm, optimization technique, or data structure paradigm.",
    display_order: 3,
  },
  {
    title: "Best Optimiser of the Week",
    slug: "best-optimiser-of-week",
    category: "minor",
    status: "planned",
    short_description: "OPTIMIZATION CHALLENGE",
    description: "Celebrating member submissions achieving optimal time and space complexity under tight memory constraints.",
    display_order: 4,
  },
  {
    title: "Algorithm Explained by Members",
    slug: "algo-explained-by-members",
    category: "minor",
    status: "planned",
    short_description: "MEMBER PRESENTATION",
    description: "Member-led deep dive explaining specific algorithms, graph traversal techniques, trees, or dynamic programming tricks.",
    display_order: 5,
  },
  {
    title: "Code Review Session",
    slug: "code-review-session",
    category: "minor",
    status: "planned",
    short_description: "PEER REVIEW",
    description: "Interactive code review sessions focusing on clean code practices, time complexity, and memory optimization.",
    display_order: 6,
  },

  // MAJOR
  {
    title: "Guest Speaker Webinar",
    slug: "guest-speaker-webinar",
    category: "major",
    status: "planned",
    short_description: "WEBINAR",
    description: "Interactive online session featuring competitive programming insights and ICPC Finalist Interaction.",
    display_order: 7,
  },
  {
    title: "Guest Speaker Seminar",
    slug: "guest-speaker-seminar",
    category: "major",
    status: "planned",
    short_description: "SEMINAR",
    description: "Special in-person session featuring experienced competitive programmers and software engineers sharing insights and experience.",
    display_order: 8,
  },
  {
    title: "Coding Workshops",
    slug: "coding-workshops",
    category: "major",
    status: "planned",
    short_description: "HANDS-ON WORKSHOP",
    description: "Comprehensive workshops covering DSA Masterclass, Advanced Algorithms, Graph Theory, and Dynamic Programming.",
    display_order: 9,
  },
  {
    title: "6-Hour Coding Marathon",
    slug: "coding-marathon-6hr",
    category: "major",
    status: "planned",
    short_description: "ENDURANCE CONTEST",
    description: "An intensive 6-hour endurance coding marathon testing speed, accuracy, and algorithmic strategy under pressure.",
    display_order: 10,
  },
  {
    title: "Tech Quiz Championship",
    slug: "tech-quiz-championship",
    category: "major",
    status: "planned",
    short_description: "ALGORITHMIC TRIVIA",
    description: "Fast-paced competitive quiz testing algorithmic concepts, data structures, and computer science logic.",
    display_order: 11,
  },
  {
    title: "CP Awareness Drive for Freshers",
    slug: "cp-awareness-freshers",
    category: "major",
    status: "planned",
    short_description: "ORIENTATION",
    description: "Opening drive welcoming new students to competitive programming, algorithmic thinking, and CPC initiatives.",
    display_order: 12,
  },
  {
    title: "Project Showcase",
    slug: "project-showcase",
    category: "major",
    status: "planned",
    short_description: "ALGORITHM PRESENTATION",
    description: "Member showcase featuring mini research presentations on algorithms, data structure implementations, and technical projects.",
    display_order: 13,
  },

  // ANNUAL
  {
    title: "Annual Inter-College Coding Competition",
    slug: "annual-inter-college-contest",
    category: "annual",
    status: "planned",
    short_description: "FLAGSHIP CONTEST",
    description: "Semester-long leaderboard-based competition bringing together student coders from across colleges to compete for algorithmic excellence.",
    display_order: 14,
  },
];

const SITE_SETTINGS = [
  { key: "club_name", value: "Competitive Programming Club" },
  { key: "short_name", value: "CPC" },
  { key: "university", value: "Visvesvaraya Technological University" },
  { key: "tagline", value: "THINK.CODE.COMPETE." },
  { key: "contact_email", value: "cpclub.vtu@gmail.com" },
  { key: "instagram", value: "https://www.instagram.com/cpc.vtu" },
  { key: "linkedin", value: "https://www.linkedin.com/company/competitive-programming-club-vtu/" },
  { key: "whatsapp", value: "https://chat.whatsapp.com/Ha0jj2kgbzmGaYrPTcDu5f" },
  { key: "join_url", value: "https://docs.google.com/forms/d/e/1FAIpQLScFBb0fcrqpnAmhNlPxvdJuLs-aektiPrKmbLULimk9WNGjTQ/viewform" },
  { key: "meeting_notice", value: "Schedule will be announced by the team." },
];

async function seed() {
  console.log("🌱 Starting CPC Content Migration...");

  // Auth check
  const args = process.argv.slice(2);
  const emailArg = args[0] || process.env.ADMIN_EMAIL;
  const passArg = args[1] || process.env.ADMIN_PASSWORD;

  if (emailArg && passArg) {
    console.log(`Authenticating as ${emailArg}...`);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: emailArg,
      password: passArg,
    });
    if (authError) {
      console.error("Auth failed:", authError.message);
    } else {
      console.log("Authenticated successfully!");
    }
  }

  let teamInserted = 0, teamUpdated = 0, teamSkipped = 0;
  let mentorInserted = 0, mentorUpdated = 0, mentorSkipped = 0;
  let eventInserted = 0, eventUpdated = 0, eventSkipped = 0;
  let settingUpserted = 0;

  // 1. Seed Team Members
  for (const m of TEAM_MEMBERS) {
    const { data: existing } = await supabase
      .from("team_members")
      .select("id")
      .eq("name", m.name);

    const teamPayload = {
      name: m.name,
      role: m.role,
      category: m.category,
      display_order: m.display_order,
      published: true,
    };

    if (existing && existing.length > 0) {
      const { error } = await supabase
        .from("team_members")
        .update(teamPayload)
        .eq("name", m.name);
      if (error) {
        console.error(`Error updating team member ${m.name}:`, error.message);
        teamSkipped++;
      } else {
        teamUpdated++;
      }
    } else {
      const { error } = await supabase.from("team_members").insert({
        ...teamPayload,
        photo_url: null,
        bio: null,
        linkedin_url: null,
        instagram_url: null,
        github_url: null,
      });
      if (error) {
        console.error(`Error inserting team member ${m.name}:`, error.message);
        teamSkipped++;
      } else {
        teamInserted++;
      }
    }
  }

  // 2. Seed Mentors
  for (const m of MENTORS) {
    const { data: existing } = await supabase
      .from("mentors")
      .select("id")
      .eq("name", m.name);

    const mentorPayload = {
      name: m.name,
      mentor_type: m.mentor_type,
      bio: m.bio,
      display_order: m.display_order,
      published: true,
    };

    if (existing && existing.length > 0) {
      const { error } = await supabase
        .from("mentors")
        .update(mentorPayload)
        .eq("name", m.name);
      if (error) {
        console.error(`Error updating mentor ${m.name}:`, error.message);
        mentorSkipped++;
      } else {
        mentorUpdated++;
      }
    } else {
      const { error } = await supabase.from("mentors").insert({
        ...mentorPayload,
        photo_url: null,
        linkedin_url: null,
        profile_url: null,
      });
      if (error) {
        console.error(`Error inserting mentor ${m.name}:`, error.message);
        mentorSkipped++;
      } else {
        mentorInserted++;
      }
    }
  }

  // 3. Seed Events
  for (const e of EVENTS) {
    const { data: existing } = await supabase
      .from("events")
      .select("id")
      .eq("slug", e.slug);

    const eventPayload = {
      title: e.title,
      slug: e.slug,
      category: e.category,
      status: e.status,
      short_description: e.short_description,
      description: e.description,
      event_date: null,
      start_time: null,
      end_time: null,
      location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
      registration_url: null,
      banner_url: null,
      gallery_urls: [],
      organizers: [],
      display_order: e.display_order,
      published: true,
    };

    if (existing && existing.length > 0) {
      const { error } = await supabase
        .from("events")
        .update(eventPayload)
        .eq("slug", e.slug);
      if (error) {
        console.error(`Error updating event ${e.slug}:`, error.message);
        eventSkipped++;
      } else {
        eventUpdated++;
      }
    } else {
      const { error } = await supabase.from("events").insert(eventPayload);
      if (error) {
        console.error(`Error inserting event ${e.slug}:`, error.message);
        eventSkipped++;
      } else {
        eventInserted++;
      }
    }
  }

  // 4. Seed Site Settings
  for (const s of SITE_SETTINGS) {
    const { error } = await supabase
      .from("site_settings")
      .upsert({ key: s.key, value: s.value }, { onConflict: "key" });
    if (error) console.error(`Error upserting setting ${s.key}:`, error.message);
    else settingUpserted++;
  }

  console.log("\n=================================");
  console.log("MIGRATION SUMMARY:");
  console.log(`Team: ${teamInserted} inserted, ${teamUpdated} updated, ${teamSkipped} skipped`);
  console.log(`Mentors: ${mentorInserted} inserted, ${mentorUpdated} updated, ${mentorSkipped} skipped`);
  console.log(`Events: ${eventInserted} inserted, ${eventUpdated} updated, ${eventSkipped} skipped`);
  console.log(`Site Settings: ${settingUpserted} upserted`);
  console.log("=================================\n");
}

seed().catch(console.error);
