import { isSupabaseConfigured, supabase } from "./supabase";
import {
  eventRoadmap,
  mentorGroups,
  teamGroups,
  type ClubEvent,
  type MentorGroup,
  type TeamGroup,
} from "@/data/club";

/* ============================================================
   TYPES & SCHEMAS
   ============================================================ */

export type UserRole = "super_admin" | "content_admin" | "user";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface EventRecord {
  id: string;
  title: string;
  slug: string;
  category: "minor" | "major" | "annual";
  status: "draft" | "planned" | "upcoming" | "ongoing" | "completed" | "archived";
  short_description: string | null;
  description: string | null;
  event_date: string | null;
  start_time: string | null;
  end_time: string | null;
  location: string;
  registration_url: string | null;
  banner_url: string | null;
  gallery_urls: string[];
  organizers: string[];
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface TeamMemberRecord {
  id: string;
  name: string;
  role: string;
  category: string; // division e.g. "LEADERSHIP", "TECHNICAL & CONTESTS", "COMMUNITY & MEDIA"
  bio: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  github_url: string | null;
  email: string | null;
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface MentorRecord {
  id: string;
  name: string;
  mentor_type: string; // e.g. "Competitive Programming Mentor"
  affiliation: string;
  bio: string | null;
  photo_url: string | null;
  linkedin_url: string | null;
  profile_url: string | null;
  display_order: number;
  published: boolean;
  created_at?: string;
  updated_at?: string;
}

export interface AnnouncementRecord {
  id: string;
  title: string;
  content: string;
  link_url: string | null;
  published: boolean;
  published_at: string | null;
  display_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface SiteSettingRecord {
  id: string;
  key: string;
  value: string;
  created_at?: string;
  updated_at?: string;
}

export interface AuditLogRecord {
  id: string;
  user_id: string | null;
  user_email: string | null;
  action: string; // e.g. "CREATE_EVENT", "UPDATE_TEAM", "PUBLISH_ANNOUNCEMENT"
  table_name: string;
  record_id: string | null;
  details: Record<string, unknown> | null;
  created_at: string;
}

/* ============================================================
   AUDIT LOG HELPER
   ============================================================ */

export async function createAuditLog(
  action: string,
  tableName: string,
  recordId: string | null = null,
  details: Record<string, unknown> | null = null,
) {
  if (!isSupabaseConfigured) return;
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    await supabase.from("audit_logs").insert([
      {
        user_id: user?.id ?? null,
        user_email: user?.email ?? null,
        action,
        table_name: tableName,
        record_id: recordId,
        details,
      },
    ]);
  } catch (err) {
    console.warn("Audit logging failed silently:", err);
  }
}

/* ============================================================
   PUBLIC FETCH FUNCTIONS (WITH STATIC FALLBACK)
   ============================================================ */

/** Fetch public events from Supabase, or fallback to static eventRoadmap */
export async function getPublicEvents(): Promise<ClubEvent[]> {
  if (!isSupabaseConfigured) return eventRoadmap;

  try {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return eventRoadmap;
    }

    return data.map((item: EventRecord) => {
      const categoryUpper = (item.category?.toUpperCase() ?? "MINOR") as "MINOR" | "MAJOR" | "ANNUAL";
      const statusUpper = (item.status?.toUpperCase() ?? "PLANNED") as ClubEvent["status"];

      return {
        id: item.slug || item.id,
        name: item.title,
        category: categoryUpper,
        type: item.short_description || "SESSION",
        date: item.event_date || null,
        time: item.start_time ? (item.end_time ? `${item.start_time} - ${item.end_time}` : item.start_time) : null,
        location: item.location || "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
        description: item.description || "",
        status: statusUpper,
        registrationUrl: item.registration_url || null,
        organizers: Array.isArray(item.organizers) ? item.organizers : [],
        gallery: Array.isArray(item.gallery_urls) ? item.gallery_urls : item.banner_url ? [item.banner_url] : [],
      };
    });
  } catch {
    return eventRoadmap;
  }
}

/** Fetch public team members from Supabase, or fallback to static teamGroups */
export async function getPublicTeam(): Promise<TeamGroup[]> {
  if (!isSupabaseConfigured) return teamGroups;

  try {
    const { data, error } = await supabase
      .from("team_members")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return teamGroups;
    }

    const groupsMap = new Map<string, TeamGroup>();

    data.forEach((item: TeamMemberRecord) => {
      const groupName = item.category || "GENERAL";
      if (!groupsMap.has(groupName)) {
        groupsMap.set(groupName, { name: groupName, members: [] });
      }
      groupsMap.get(groupName)!.members.push({
        name: item.name,
        role: item.role,
        bio: item.bio,
        photo: item.photo_url,
        linkedin: item.linkedin_url,
        github: item.github_url,
        email: item.email,
      });
    });

    return Array.from(groupsMap.values());
  } catch {
    return teamGroups;
  }
}

/** Fetch public mentors from Supabase, or fallback to static mentorGroups */
export async function getPublicMentors(): Promise<MentorGroup[]> {
  if (!isSupabaseConfigured) return mentorGroups;

  try {
    const { data, error } = await supabase
      .from("mentors")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return mentorGroups;
    }

    return [
      {
        name: "CONFIRMED MENTORS",
        mentors: data.map((item: MentorRecord) => ({
          name: item.name,
          designation: item.mentor_type || "Competitive Programming Mentor",
          affiliation: item.affiliation || "VTU",
          intro: item.bio || null,
          photo: item.photo_url || null,
          linkedin: item.linkedin_url || null,
        })),
      },
    ];
  } catch {
    return mentorGroups;
  }
}

/** Fetch public announcements from Supabase */
export async function getPublicAnnouncements(): Promise<AnnouncementRecord[]> {
  if (!isSupabaseConfigured) return [];

  try {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data) return [];
    return data;
  } catch {
    return [];
  }
}

/** Fetch site settings from Supabase */
export async function getSiteSettings(): Promise<Record<string, string>> {
  if (!isSupabaseConfigured) return {};

  try {
    const { data, error } = await supabase.from("site_settings").select("*");
    if (error || !data) return {};

    const settings: Record<string, string> = {};
    data.forEach((s: SiteSettingRecord) => {
      settings[s.key] = s.value;
    });
    return settings;
  } catch {
    return {};
  }
}

/* ============================================================
   ADMIN CRUD OPERATIONS
   ============================================================ */

/* --- EVENTS --- */
export async function getAllEventsAdmin(): Promise<EventRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("events").select("*").order("display_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertEventAdmin(event: Partial<EventRecord>) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const isNew = !event.id;
  const { data, error } = await supabase.from("events").upsert(event).select().single();
  if (error) throw error;
  await createAuditLog(isNew ? "CREATE_EVENT" : "UPDATE_EVENT", "events", data.id, { title: data.title });
  return data;
}

export async function deleteEventAdmin(id: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("events").delete().eq("id", id);
  if (error) throw error;
  await createAuditLog("DELETE_EVENT", "events", id);
}

/* --- TEAM MEMBERS --- */
export async function getAllTeamAdmin(): Promise<TeamMemberRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("team_members").select("*").order("display_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertTeamMemberAdmin(member: Partial<TeamMemberRecord>) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const isNew = !member.id;
  const { data, error } = await supabase.from("team_members").upsert(member).select().single();
  if (error) throw error;
  await createAuditLog(isNew ? "CREATE_TEAM_MEMBER" : "UPDATE_TEAM_MEMBER", "team_members", data.id, { name: data.name });
  return data;
}

export async function deleteTeamMemberAdmin(id: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) throw error;
  await createAuditLog("DELETE_TEAM_MEMBER", "team_members", id);
}

/* --- MENTORS --- */
export async function getAllMentorsAdmin(): Promise<MentorRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("mentors").select("*").order("display_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertMentorAdmin(mentor: Partial<MentorRecord>) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const isNew = !mentor.id;
  const { data, error } = await supabase.from("mentors").upsert(mentor).select().single();
  if (error) throw error;
  await createAuditLog(isNew ? "CREATE_MENTOR" : "UPDATE_MENTOR", "mentors", data.id, { name: data.name });
  return data;
}

export async function deleteMentorAdmin(id: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("mentors").delete().eq("id", id);
  if (error) throw error;
  await createAuditLog("DELETE_MENTOR", "mentors", id);
}

/* --- ANNOUNCEMENTS --- */
export async function getAllAnnouncementsAdmin(): Promise<AnnouncementRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("announcements").select("*").order("display_order", { ascending: true });
  if (error) throw error;
  return data ?? [];
}

export async function upsertAnnouncementAdmin(announcement: Partial<AnnouncementRecord>) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const isNew = !announcement.id;
  const { data, error } = await supabase.from("announcements").upsert(announcement).select().single();
  if (error) throw error;
  await createAuditLog(isNew ? "CREATE_ANNOUNCEMENT" : "UPDATE_ANNOUNCEMENT", "announcements", data.id, { title: data.title });
  return data;
}

export async function deleteAnnouncementAdmin(id: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.from("announcements").delete().eq("id", id);
  if (error) throw error;
  await createAuditLog("DELETE_ANNOUNCEMENT", "announcements", id);
}

/* --- SITE SETTINGS --- */
export async function getAllSiteSettingsAdmin(): Promise<SiteSettingRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("site_settings").select("*");
  if (error) throw error;
  return data ?? [];
}

export async function upsertSiteSettingAdmin(key: string, value: string) {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { data, error } = await supabase.from("site_settings").upsert({ key, value }, { onConflict: "key" }).select().single();
  if (error) throw error;
  await createAuditLog("UPDATE_SITE_SETTING", "site_settings", data.id, { key, value });
  return data;
}

/* --- AUDIT LOGS --- */
export async function getAuditLogsAdmin(limit = 50): Promise<AuditLogRecord[]> {
  if (!isSupabaseConfigured) return [];
  const { data, error } = await supabase.from("audit_logs").select("*").order("created_at", { ascending: false }).limit(limit);
  if (error) throw error;
  return data ?? [];
}

/* ============================================================
   STORAGE FUNCTIONS (cpc-media bucket)
   ============================================================ */

export async function uploadMediaFile(file: File, folder: "team" | "mentors" | "events" | "general" = "general"): Promise<string> {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");

  const fileExt = file.name.split(".").pop();
  const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;

  const { error } = await supabase.storage.from("cpc-media").upload(fileName, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) throw error;

  const { data: publicUrlData } = supabase.storage.from("cpc-media").getPublicUrl(fileName);

  await createAuditLog("UPLOAD_MEDIA", "storage", null, { fileName, folder, publicUrl: publicUrlData.publicUrl });
  return publicUrlData.publicUrl;
}

export async function deleteMediaFile(path: string): Promise<void> {
  if (!isSupabaseConfigured) throw new Error("Supabase is not configured.");
  const { error } = await supabase.storage.from("cpc-media").remove([path]);
  if (error) throw error;
  await createAuditLog("DELETE_MEDIA", "storage", null, { path });
}
