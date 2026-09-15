import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

// Load .env.local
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

const supabase = createClient(supabaseUrl, supabaseKey);

async function validateAndFix() {
  console.log("=== RUNNING DATABASE VALIDATION & CORRECTION ===");

  // 1. Check and fix Event Statuses
  const { data: events, error: evError } = await supabase.from("events").select("id, title, category, status, published, event_date");
  if (evError) console.error("Error fetching events:", evError.message);
  else {
    console.log("\n--- EVENTS IN DATABASE ---");
    for (const e of events) {
      if (e.status !== "planned" || e.event_date !== null || !e.published) {
        console.log(`Fixing event ${e.title} (${e.id}) -> setting status=planned, event_date=null, published=true`);
        await supabase
          .from("events")
          .update({ status: "planned", event_date: null, start_time: null, end_time: null, published: true })
          .eq("id", e.id);
      }
    }
  }

  // 2. Check and fix Mentors
  const { data: mentors, error: mError } = await supabase.from("mentors").select("id, name, mentor_type, bio");
  if (mError) console.error("Error fetching mentors:", mError.message);
  else {
    console.log("\n--- MENTORS IN DATABASE ---");
    for (const m of mentors) {
      if (m.name === "Advika Gurav" && m.bio !== null && m.bio !== "") {
        console.log(`Fixing Advika Gurav bio -> setting to NULL`);
        await supabase.from("mentors").update({ bio: null }).eq("id", m.id);
      }
    }
  }

  // 3. Final Fetch & Report
  console.log("\n==================================================");
  console.log("FINAL DATABASE CONTENT REPORT");
  console.log("==================================================");

  // Grouped Events
  const { data: finalEvents } = await supabase.from("events").select("id, title, slug, category, status, published, event_date").order("display_order", { ascending: true });
  console.log(`\nTOTAL EVENTS: ${finalEvents?.length ?? 0}`);
  const eventCounts = { minor: 0, major: 0, annual: 0 };
  (finalEvents || []).forEach((e) => {
    eventCounts[e.category] = (eventCounts[e.category] || 0) + 1;
    console.log(`  - [${e.category.toUpperCase()}] ${e.title} (slug: ${e.slug}, status: ${e.status}, published: ${e.published}, date: ${e.event_date ?? "NULL"})`);
  });
  console.log(`Category Breakdown -> Minor: ${eventCounts.minor}, Major: ${eventCounts.major}, Annual: ${eventCounts.annual}`);

  // Mentors
  const { data: finalMentors } = await supabase.from("mentors").select("id, name, mentor_type, bio, published").order("display_order", { ascending: true });
  console.log(`\nTOTAL MENTORS: ${finalMentors?.length ?? 0}`);
  (finalMentors || []).forEach((m) => {
    console.log(`  - ${m.name} | Type: ${m.mentor_type} | Bio: ${m.bio ? JSON.stringify(m.bio) : "NULL"}`);
  });

  // Team Members
  const { data: finalTeam } = await supabase.from("team_members").select("id, name, role, category, published").order("display_order", { ascending: true });
  console.log(`\nTOTAL TEAM MEMBERS: ${finalTeam?.length ?? 0}`);
  (finalTeam || []).forEach((t) => {
    console.log(`  - ${t.name} | Role: ${t.role} | Division: ${t.category}`);
  });

  // Site Settings
  const { data: finalSettings } = await supabase.from("site_settings").select("key, value");
  console.log(`\nSITE SETTINGS COUNT: ${finalSettings?.length ?? 0}`);
  (finalSettings || []).forEach((s) => {
    console.log(`  - ${s.key}: ${s.value}`);
  });
}

validateAndFix().catch(console.error);
