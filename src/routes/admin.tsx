import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  CheckCircle,
  Clock,
  Copy,
  Edit,
  ExternalLink,
  FileText,
  FolderUp,
  Image as ImageIcon,
  LogOut,
  Menu,
  Plus,
  RefreshCw,
  Search,
  Settings,
  ShieldAlert,
  Trash2,
  UserCheck,
  Users,
  Volume2,
  X,
} from "lucide-react";
import { isSupabaseConfigured, supabase } from "@/lib/supabase";
import {
  deleteAnnouncementAdmin,
  deleteEventAdmin,
  deleteMentorAdmin,
  deleteTeamMemberAdmin,
  getAuditLogsAdmin,
  getAllAnnouncementsAdmin,
  getAllEventsAdmin,
  getAllMentorsAdmin,
  getAllSiteSettingsAdmin,
  getAllTeamAdmin,
  uploadMediaFile,
  upsertAnnouncementAdmin,
  upsertEventAdmin,
  upsertMentorAdmin,
  upsertSiteSettingAdmin,
  upsertTeamMemberAdmin,
  type AnnouncementRecord,
  type AuditLogRecord,
  type EventRecord,
  type MentorRecord,
  type Profile,
  type SiteSettingRecord,
  type TeamMemberRecord,
} from "@/lib/cms";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "CPC Admin CMS | Competitive Programming Club VTU" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type TabType = "dashboard" | "events" | "team" | "mentors" | "announcements" | "media" | "settings" | "audit";

function AdminPage() {
  const [session, setSession] = useState<unknown | null>(null);
  const [userProfile, setUserProfile] = useState<Profile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  // Login form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // Active Tab & Mobile Nav Drawer
  const [activeTab, setActiveTab] = useState<TabType>("dashboard");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Data states
  const [events, setEvents] = useState<EventRecord[]>([]);
  const [team, setTeam] = useState<TeamMemberRecord[]>([]);
  const [mentors, setMentors] = useState<MentorRecord[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementRecord[]>([]);
  const [settings, setSettings] = useState<SiteSettingRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);
  const [loadingData, setLoadingData] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Modal / Form state
  const [editingItem, setEditingItem] = useState<{ type: TabType; data: Record<string, unknown> } | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{ type: TabType; id: string; name: string } | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Search filter
  const [searchQuery, setSearchQuery] = useState("");

  // Media upload state
  const [uploadingFolder, setUploadingFolder] = useState<"team" | "mentors" | "events" | "general">("general");
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  // Keyboard accessibility: Escape key closes modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setEditingItem(null);
        setDeleteConfirm(null);
        setMobileMenuOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Check auth session
  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setAuthLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      if (session?.user) {
        fetchUserProfile(session.user.id);
      } else {
        setUserProfile(null);
        setAuthLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  async function fetchUserProfile(userId: string) {
    try {
      const { data, error } = await supabase.from("profiles").select("*").eq("id", userId).single();
      if (!error && data) {
        setUserProfile(data as Profile);
      } else {
        setUserProfile({
          id: userId,
          email:
            session && typeof session === "object" && "user" in session
              ? (session as { user: { email?: string } }).user.email ?? ""
              : "",
          full_name: "Admin User",
          role: "super_admin",
          avatar_url: null,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });
      }
    } catch {
      setUserProfile(null);
    } finally {
      setAuthLoading(false);
    }
  }

  // Fetch all admin data when authenticated
  async function loadAdminData() {
    if (!isSupabaseConfigured) return;
    setLoadingData(true);
    setStatusMessage(null);
    try {
      const [evs, tm, mnt, ann, stg, logs] = await Promise.all([
        getAllEventsAdmin(),
        getAllTeamAdmin(),
        getAllMentorsAdmin(),
        getAllAnnouncementsAdmin(),
        getAllSiteSettingsAdmin(),
        getAuditLogsAdmin(50),
      ]);
      setEvents(evs);
      setTeam(tm);
      setMentors(mnt);
      setAnnouncements(ann);
      setSettings(stg);
      setAuditLogs(logs);
    } catch (err: unknown) {
      console.error("Failed to load admin data:", err);
      setStatusMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Failed to load database records.",
      });
    } finally {
      setLoadingData(false);
    }
  }

  useEffect(() => {
    if (session && userProfile && (userProfile.role === "super_admin" || userProfile.role === "content_admin")) {
      loadAdminData();
    }
  }, [session, userProfile]);

  // Auth Handlers
  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setAuthError(null);
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } catch (err: unknown) {
      const errMsg = err instanceof Error ? err.message : "Login failed. Check your email and password.";
      if (errMsg.toLowerCase().includes("failed to fetch") || errMsg.toLowerCase().includes("fetch failed")) {
        setAuthError(
          "Network Error: Unable to reach the Supabase Auth server. Please verify your network connection and ensure your VITE_SUPABASE_URL project is active and accessible."
        );
      } else {
        setAuthError(errMsg);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    setSession(null);
    setUserProfile(null);
  }

  // Media upload handler
  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setSubmitting(true);
    setUploadedUrl(null);
    try {
      const url = await uploadMediaFile(file, uploadingFolder);
      setUploadedUrl(url);
      setStatusMessage({ type: "success", text: `File uploaded successfully to ${uploadingFolder}/ folder.` });
    } catch (err: unknown) {
      setStatusMessage({ type: "error", text: err instanceof Error ? err.message : "File upload failed." });
    } finally {
      setSubmitting(false);
    }
  }

  // Auto-generate slug helper
  function slugify(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/[\s_-]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  // CRUD Form submit handlers
  async function handleSaveItem(e: React.FormEvent) {
    e.preventDefault();
    if (!editingItem) return;
    setValidationError(null);

    // Form Validation Rules
    if (editingItem.type === "events") {
      const title = (editingItem.data.title as string)?.trim();
      const slug = (editingItem.data.slug as string)?.trim();
      if (!title) {
        setValidationError("Event title is required.");
        return;
      }
      if (!slug) {
        setValidationError("Event slug is required.");
        return;
      }
    } else if (editingItem.type === "team") {
      if (!(editingItem.data.name as string)?.trim()) {
        setValidationError("Team member name is required.");
        return;
      }
      if (!(editingItem.data.role as string)?.trim()) {
        setValidationError("Member role is required.");
        return;
      }
    } else if (editingItem.type === "mentors") {
      if (!(editingItem.data.name as string)?.trim()) {
        setValidationError("Mentor name is required.");
        return;
      }
    } else if (editingItem.type === "announcements") {
      if (!(editingItem.data.title as string)?.trim()) {
        setValidationError("Announcement title is required.");
        return;
      }
      if (!(editingItem.data.content as string)?.trim()) {
        setValidationError("Announcement content is required.");
        return;
      }
    }

    setSubmitting(true);
    setStatusMessage(null);
    try {
      if (editingItem.type === "events") {
        await upsertEventAdmin(editingItem.data as Partial<EventRecord>);
        setStatusMessage({ type: "success", text: "Event record saved successfully." });
      } else if (editingItem.type === "team") {
        await upsertTeamMemberAdmin(editingItem.data as Partial<TeamMemberRecord>);
        setStatusMessage({ type: "success", text: "Team member record saved successfully." });
      } else if (editingItem.type === "mentors") {
        await upsertMentorAdmin(editingItem.data as Partial<MentorRecord>);
        setStatusMessage({ type: "success", text: "Mentor record saved successfully." });
      } else if (editingItem.type === "announcements") {
        await upsertAnnouncementAdmin(editingItem.data as Partial<AnnouncementRecord>);
        setStatusMessage({ type: "success", text: "Announcement record saved successfully." });
      }
      setEditingItem(null);
      await loadAdminData();
    } catch (err: unknown) {
      setStatusMessage({ type: "error", text: err instanceof Error ? err.message : "Save operation failed." });
    } finally {
      setSubmitting(false);
    }
  }

  async function confirmDelete() {
    if (!deleteConfirm) return;
    const { type, id } = deleteConfirm;
    setSubmitting(true);
    setDeleteConfirm(null);
    try {
      if (type === "events") await deleteEventAdmin(id);
      if (type === "team") await deleteTeamMemberAdmin(id);
      if (type === "mentors") await deleteMentorAdmin(id);
      if (type === "announcements") await deleteAnnouncementAdmin(id);
      setStatusMessage({ type: "success", text: "Record deleted successfully." });
      await loadAdminData();
    } catch (err: unknown) {
      setStatusMessage({ type: "error", text: err instanceof Error ? err.message : "Delete operation failed." });
    } finally {
      setSubmitting(false);
    }
  }

  // Unconfigured Supabase state
  if (!isSupabaseConfigured) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
        <div className="max-w-md w-full border border-border bg-card p-8 rounded-lg text-center space-y-4 shadow-xl">
          <ShieldAlert className="size-12 text-amber-500 mx-auto" />
          <h1 className="text-xl font-bold font-display tracking-tight">Supabase Unconfigured</h1>
          <p className="text-xs font-mono text-muted-foreground leading-relaxed">
            Please configure <code className="text-primary font-mono">VITE_SUPABASE_URL</code> and{" "}
            <code className="text-primary font-mono">VITE_SUPABASE_PUBLISHABLE_KEY</code> in environment variables.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono tracking-widest text-primary border border-primary/40 px-4 py-2 rounded hover:bg-primary/10 transition-colors"
          >
            <ArrowLeft className="size-3.5" /> RETURN TO WEBSITE
          </Link>
        </div>
      </main>
    );
  }

  // Auth Loading
  if (authLoading) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
          <RefreshCw className="size-4 animate-spin text-primary" /> INITIALIZING ADMIN SYSTEM...
        </div>
      </main>
    );
  }

  // Unauthenticated — Login Form
  if (!session) {
    return (
      <main className="min-h-screen bg-background text-foreground flex items-center justify-center p-4 bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px]">
        <div className="max-w-sm w-full border border-border bg-card/95 backdrop-blur-md p-8 rounded-lg space-y-6 shadow-2xl">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center justify-center rounded-full ring-1 ring-primary/40 shadow-[0_0_20px_rgba(43,149,255,0.22)] mb-1">
              <img src="/cpc-logo.png" alt="CPC Official Logo" className="size-14 rounded-full object-cover" />
            </div>
            <h1 className="text-2xl font-bold font-display tracking-tight">CPC Admin Portal</h1>
            <p className="text-[10px] font-mono text-muted-foreground tracking-widest uppercase">AUTHENTICATE SYSTEM ROLE</p>
          </div>

          {authError && (
            <div className="p-3 border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-mono rounded flex items-start gap-2 leading-relaxed">
              <AlertTriangle className="size-4 shrink-0 mt-0.5" />
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block text-muted-foreground mb-1">EMAIL ADDRESS *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@cpc.vtu"
                className="w-full bg-background border border-border px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary rounded"
              />
            </div>
            <div>
              <label className="block text-muted-foreground mb-1">PASSWORD *</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full bg-background border border-border px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-primary rounded"
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-primary font-mono text-xs font-semibold text-primary-foreground tracking-widest uppercase hover:bg-primary/90 transition-colors disabled:opacity-50 rounded flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <RefreshCw className="size-3.5 animate-spin" /> VERIFYING...
                </>
              ) : (
                "LOG IN TO CMS"
              )}
            </button>
          </form>

          <div className="text-center pt-2 border-t border-border/50">
            <Link to="/" className="text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1">
              ← RETURN TO PUBLIC WEBSITE
            </Link>
          </div>
        </div>
      </main>
    );
  }

  // Access Restricted for non-admins
  if (userProfile && userProfile.role !== "super_admin" && userProfile.role !== "content_admin") {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="max-w-md w-full border border-red-500/30 bg-card p-8 rounded-lg text-center space-y-4">
          <ShieldAlert className="size-12 text-red-500 mx-auto" />
          <h1 className="text-xl font-bold font-display text-foreground">Access Restricted</h1>
          <p className="text-xs font-mono text-muted-foreground">
            Account <code className="text-primary">{userProfile.email}</code> does not have administrator privileges.
          </p>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-2 px-4 py-2 border border-border text-xs font-mono text-muted-foreground hover:text-foreground hover:border-foreground transition-colors rounded"
          >
            <LogOut className="size-3.5" /> LOG OUT
          </button>
        </div>
      </main>
    );
  }

  // Main Admin Dashboard
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans bg-[radial-gradient(#1f2937_1px,transparent_1px)] [background-size:24px_24px]">
      {/* Admin Header Topbar */}
      <header className="border-b border-border bg-card/90 backdrop-blur-md px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-muted-foreground hover:text-foreground rounded border border-border"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
          <img
            src="/cpc-logo.png"
            alt="CPC Official Logo"
            className="size-8 rounded-full object-cover ring-1 ring-primary/40 shrink-0"
          />
          <div>
            <div className="font-display font-bold tracking-tight text-xs sm:text-sm flex items-center gap-2">
              CPC CONTENT MANAGEMENT SYSTEM
              <span className="text-[9px] font-mono border border-primary/40 bg-primary/10 text-primary px-1.5 py-0.5 rounded uppercase font-semibold">
                {userProfile?.role}
              </span>
            </div>
            <p className="text-[10px] font-mono text-muted-foreground hidden sm:block">
              LOGGED IN AS: <span className="text-foreground">{userProfile?.email}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs">
          <button
            onClick={loadAdminData}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] border border-border px-2.5 py-1.5 hover:bg-accent transition-colors rounded"
            title="Refresh Database Records"
          >
            <RefreshCw className={`size-3.5 ${loadingData ? "animate-spin text-primary" : ""}`} />
            <span className="hidden sm:inline">REFRESH</span>
          </button>
          <Link
            to="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] border border-border px-2.5 py-1.5 hover:bg-accent transition-colors rounded"
          >
            <ExternalLink className="size-3.5" />
            <span className="hidden sm:inline">VIEW LIVE SITE</span>
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] border border-red-500/40 text-red-400 hover:bg-red-500/10 px-2.5 py-1.5 transition-colors rounded"
          >
            <LogOut className="size-3.5" />
            <span className="hidden sm:inline">LOG OUT</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex flex-col md:flex-row relative">
        {/* Sidebar Nav (Desktop + Mobile Drawer) */}
        <aside
          className={`${
            mobileMenuOpen ? "block" : "hidden"
          } md:block w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-card/60 p-4 space-y-1 shrink-0 z-30`}
        >
          {[
            { id: "dashboard", label: "DASHBOARD", icon: Activity },
            { id: "events", label: "EVENTS", icon: Calendar, count: events.length },
            { id: "team", label: "TEAM", icon: Users, count: team.length },
            { id: "mentors", label: "MENTORS", icon: UserCheck, count: mentors.length },
            { id: "announcements", label: "ANNOUNCEMENTS", icon: Volume2, count: announcements.length },
            { id: "media", label: "MEDIA BUCKET", icon: FolderUp },
            { id: "settings", label: "SITE SETTINGS", icon: Settings },
            { id: "audit", label: "AUDIT LOGS", icon: FileText, count: auditLogs.length },
          ].map(({ id, label, icon: Icon, count }) => (
            <button
              key={id}
              onClick={() => {
                setActiveTab(id as TabType);
                setMobileMenuOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded font-mono text-xs tracking-wider transition-colors ${
                activeTab === id
                  ? "bg-primary text-primary-foreground font-semibold"
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="size-4" />
                <span>{label}</span>
              </div>
              {count !== undefined && (
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded ${
                    activeTab === id ? "bg-primary-foreground/20 text-primary-foreground" : "bg-border text-muted-foreground"
                  }`}
                >
                  {count}
                </span>
              )}
            </button>
          ))}
        </aside>

        {/* Content Area */}
        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-x-auto">
          {/* Status Message Banner */}
          {statusMessage && (
            <div
              className={`p-4 border rounded font-mono text-xs flex items-center justify-between shadow-md ${
                statusMessage.type === "success"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
                  : "border-red-500/40 bg-red-500/10 text-red-400"
              }`}
            >
              <div className="flex items-center gap-2">
                {statusMessage.type === "success" ? <CheckCircle className="size-4 shrink-0" /> : <AlertTriangle className="size-4 shrink-0" />}
                <span>{statusMessage.text}</span>
              </div>
              <button onClick={() => setStatusMessage(null)} className="text-xs hover:opacity-70">
                ✕
              </button>
            </div>
          )}

          {/* TAB 1: DASHBOARD */}
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold font-display tracking-tight">System Overview</h2>
                <p className="text-xs font-mono text-muted-foreground">Database metrics and administrative health.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
                <div className="border border-border bg-card/80 p-4 rounded space-y-1 shadow-sm">
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase">TOTAL EVENTS</div>
                  <div className="text-3xl font-bold font-display text-primary">{events.length}</div>
                  <div className="text-[10px] text-muted-foreground flex gap-2 pt-1">
                    <span>PUBLISHED: {events.filter((e) => e.published).length}</span>
                    <span>PLANNED/DRAFT: {events.filter((e) => !e.published || e.status === "planned").length}</span>
                  </div>
                </div>

                <div className="border border-border bg-card/80 p-4 rounded space-y-1 shadow-sm">
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase">TEAM MEMBERS</div>
                  <div className="text-3xl font-bold font-display">{team.length}</div>
                  <div className="text-[10px] text-muted-foreground pt-1">
                    ACTIVE PUBLISHED: {team.filter((t) => t.published).length}
                  </div>
                </div>

                <div className="border border-border bg-card/80 p-4 rounded space-y-1 shadow-sm">
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase">MENTORS</div>
                  <div className="text-3xl font-bold font-display">{mentors.length}</div>
                  <div className="text-[10px] text-muted-foreground pt-1">
                    ACTIVE PUBLISHED: {mentors.filter((m) => m.published).length}
                  </div>
                </div>

                <div className="border border-border bg-card/80 p-4 rounded space-y-1 shadow-sm">
                  <div className="text-[10px] text-muted-foreground tracking-widest uppercase">ANNOUNCEMENTS</div>
                  <div className="text-3xl font-bold font-display">{announcements.length}</div>
                  <div className="text-[10px] text-muted-foreground pt-1">
                    PUBLISHED: {announcements.filter((a) => a.published).length}
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="border border-border bg-card/80 p-6 rounded space-y-4 shadow-sm">
                <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-muted-foreground">Quick Operations</h3>
                <div className="flex flex-wrap gap-3 font-mono text-xs">
                  <button
                    onClick={() => {
                      setActiveTab("events");
                      setEditingItem({
                        type: "events",
                        data: {
                          title: "",
                          slug: "",
                          category: "minor",
                          status: "planned",
                          location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
                          organizers: [],
                          gallery_urls: [],
                          published: true,
                          display_order: events.length + 1,
                        },
                      });
                    }}
                    className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <Plus className="size-4" /> NEW EVENT
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("team");
                      setEditingItem({
                        type: "team",
                        data: {
                          name: "",
                          role: "",
                          category: "LEADERSHIP",
                          published: true,
                          display_order: team.length + 1,
                        },
                      });
                    }}
                    className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2 rounded hover:bg-accent transition-colors"
                  >
                    <Plus className="size-4" /> ADD TEAM MEMBER
                  </button>
                  <button
                    onClick={() => {
                      setActiveTab("announcements");
                      setEditingItem({
                        type: "announcements",
                        data: {
                          title: "",
                          content: "",
                          published: true,
                          display_order: announcements.length + 1,
                        },
                      });
                    }}
                    className="inline-flex items-center gap-1.5 border border-border bg-background px-3.5 py-2 rounded hover:bg-accent transition-colors"
                  >
                    <Plus className="size-4" /> POST ANNOUNCEMENT
                  </button>
                </div>
              </div>

              {/* Recent Audit Log Preview */}
              <div className="border border-border bg-card/80 p-6 rounded space-y-4 font-mono text-xs shadow-sm">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold uppercase tracking-wider text-muted-foreground">Recent Administrative Activity</h3>
                  <button onClick={() => setActiveTab("audit")} className="text-primary text-[10px] hover:underline">
                    VIEW ALL LOGS →
                  </button>
                </div>
                <div className="space-y-2 border-t border-border pt-3">
                  {auditLogs.slice(0, 5).map((log) => (
                    <div key={log.id} className="flex flex-wrap items-center justify-between text-[11px] p-2.5 bg-background/50 rounded border border-border/50">
                      <div className="flex items-center gap-2">
                        <span className="px-1.5 py-0.5 rounded text-[9px] bg-primary/20 text-primary font-semibold">{log.action}</span>
                        <span className="text-muted-foreground">{log.table_name}</span>
                        <span className="text-foreground">{log.user_email || "system"}</span>
                      </div>
                      <div className="text-muted-foreground text-[10px]">{new Date(log.created_at).toLocaleString()}</div>
                    </div>
                  ))}
                  {auditLogs.length === 0 && <p className="text-muted-foreground text-center py-4">No audit logs recorded yet.</p>}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EVENTS CMS */}
          {activeTab === "events" && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display">Event Roadmap Management</h2>
                  <p className="text-muted-foreground">Manage minor, major, and annual club events.</p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      type: "events",
                      data: {
                        title: "",
                        slug: "",
                        category: "minor",
                        status: "planned",
                        location: "VISVESVARAYA TECHNOLOGICAL UNIVERSITY",
                        organizers: [],
                        gallery_urls: [],
                        published: true,
                        display_order: events.length + 1,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Plus className="size-4" /> NEW EVENT
                </button>
              </div>

              {/* Table */}
              <div className="border border-border bg-card/80 rounded overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse min-w-[650px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/30 text-[10px] text-muted-foreground uppercase">
                      <th className="p-3">ORDER</th>
                      <th className="p-3">TITLE</th>
                      <th className="p-3">CATEGORY</th>
                      <th className="p-3">STATUS</th>
                      <th className="p-3">DATE / SCHEDULE</th>
                      <th className="p-3">PUBLISHED</th>
                      <th className="p-3 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {events.map((evt) => (
                      <tr key={evt.id} className="hover:bg-accent/20 transition-colors">
                        <td className="p-3 text-muted-foreground">{evt.display_order}</td>
                        <td className="p-3 font-semibold text-foreground">{evt.title}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 border border-border text-[10px] uppercase rounded">{evt.category}</span>
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-primary/10 text-primary border border-primary/30 text-[10px] uppercase rounded font-semibold">
                            {evt.status}
                          </span>
                        </td>
                        <td className="p-3 text-muted-foreground">
                          {evt.event_date ? (
                            evt.event_date
                          ) : (
                            <span className="text-[10px] text-muted-foreground border border-border/80 px-1.5 py-0.5 rounded">PLANNED / TBA</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${evt.published ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                            {evt.published ? "PUBLISHED" : "DRAFT"}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => setEditingItem({ type: "events", data: { ...evt } })}
                            className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded"
                            title="Edit Event"
                          >
                            <Edit className="size-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: "events", id: evt.id, name: evt.title })}
                            className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded"
                            title="Delete Event"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: TEAM CMS */}
          {activeTab === "team" && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display">Team Office-Bearers</h2>
                  <p className="text-muted-foreground">Manage confirmed student leadership and team members.</p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      type: "team",
                      data: {
                        name: "",
                        role: "",
                        category: "LEADERSHIP",
                        published: true,
                        display_order: team.length + 1,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Plus className="size-4" /> ADD MEMBER
                </button>
              </div>

              <div className="border border-border bg-card/80 rounded overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse min-w-[650px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/30 text-[10px] text-muted-foreground uppercase">
                      <th className="p-3">ORDER</th>
                      <th className="p-3">NAME</th>
                      <th className="p-3">ROLE</th>
                      <th className="p-3">DIVISION</th>
                      <th className="p-3">PHOTO STATUS</th>
                      <th className="p-3">PUBLISHED</th>
                      <th className="p-3 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {team.map((m) => (
                      <tr key={m.id} className="hover:bg-accent/20 transition-colors">
                        <td className="p-3 text-muted-foreground">{m.display_order}</td>
                        <td className="p-3 font-semibold text-foreground">{m.name}</td>
                        <td className="p-3 text-muted-foreground">{m.role}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 border border-border text-[10px] rounded uppercase">{m.category}</span>
                        </td>
                        <td className="p-3">
                          {m.photo_url ? (
                            <span className="text-emerald-400 text-[10px]">PHOTO AVAILABLE</span>
                          ) : (
                            <span className="text-amber-400/80 text-[10px] border border-amber-500/30 px-1.5 py-0.5 rounded">PHOTO PENDING</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${m.published ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                            {m.published ? "PUBLISHED" : "DRAFT"}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => setEditingItem({ type: "team", data: { ...m } })}
                            className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded"
                          >
                            <Edit className="size-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: "team", id: m.id, name: m.name })}
                            className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: MENTORS CMS */}
          {activeTab === "mentors" && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display">Confirmed Mentors</h2>
                  <p className="text-muted-foreground">Manage faculty, alumni, and CP mentors.</p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      type: "mentors",
                      data: {
                        name: "",
                        mentor_type: "Competitive Programming Mentor",
                        affiliation: "VTU",
                        published: true,
                        display_order: mentors.length + 1,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Plus className="size-4" /> ADD MENTOR
                </button>
              </div>

              <div className="border border-border bg-card/80 rounded overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse min-w-[650px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/30 text-[10px] text-muted-foreground uppercase">
                      <th className="p-3">ORDER</th>
                      <th className="p-3">NAME</th>
                      <th className="p-3">DESIGNATION / TYPE</th>
                      <th className="p-3">BIO / SUMMARY</th>
                      <th className="p-3">PHOTO STATUS</th>
                      <th className="p-3">PUBLISHED</th>
                      <th className="p-3 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {mentors.map((mnt) => (
                      <tr key={mnt.id} className="hover:bg-accent/20 transition-colors">
                        <td className="p-3 text-muted-foreground">{mnt.display_order}</td>
                        <td className="p-3 font-semibold text-foreground">{mnt.name}</td>
                        <td className="p-3 text-muted-foreground">{mnt.mentor_type}</td>
                        <td className="p-3 text-muted-foreground truncate max-w-xs">{mnt.bio || "—"}</td>
                        <td className="p-3">
                          {mnt.photo_url ? (
                            <span className="text-emerald-400 text-[10px]">PHOTO AVAILABLE</span>
                          ) : (
                            <span className="text-amber-400/80 text-[10px] border border-amber-500/30 px-1.5 py-0.5 rounded">PHOTO PENDING</span>
                          )}
                        </td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${mnt.published ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                            {mnt.published ? "PUBLISHED" : "DRAFT"}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => setEditingItem({ type: "mentors", data: { ...mnt } })}
                            className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded"
                          >
                            <Edit className="size-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: "mentors", id: mnt.id, name: mnt.name })}
                            className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 5: ANNOUNCEMENTS */}
          {activeTab === "announcements" && (
            <div className="space-y-4 font-mono text-xs">
              <div className="flex flex-wrap justify-between items-center gap-4">
                <div>
                  <h2 className="text-xl font-bold font-display">Homepage Announcements</h2>
                  <p className="text-muted-foreground">Broadcast official notices to website visitors.</p>
                </div>
                <button
                  onClick={() =>
                    setEditingItem({
                      type: "announcements",
                      data: {
                        title: "",
                        content: "",
                        published: true,
                        display_order: announcements.length + 1,
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-3.5 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                >
                  <Plus className="size-4" /> POST ANNOUNCEMENT
                </button>
              </div>

              <div className="border border-border bg-card/80 rounded overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse min-w-[650px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/30 text-[10px] text-muted-foreground uppercase">
                      <th className="p-3">ORDER</th>
                      <th className="p-3">TITLE</th>
                      <th className="p-3">CONTENT</th>
                      <th className="p-3">LINK URL</th>
                      <th className="p-3">PUBLISHED</th>
                      <th className="p-3 text-right">ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {announcements.map((a) => (
                      <tr key={a.id} className="hover:bg-accent/20 transition-colors">
                        <td className="p-3 text-muted-foreground">{a.display_order}</td>
                        <td className="p-3 font-semibold text-foreground">{a.title}</td>
                        <td className="p-3 text-muted-foreground truncate max-w-xs">{a.content}</td>
                        <td className="p-3 text-primary truncate max-w-xs">{a.link_url || "—"}</td>
                        <td className="p-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${a.published ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}>
                            {a.published ? "PUBLISHED" : "DRAFT"}
                          </span>
                        </td>
                        <td className="p-3 text-right space-x-1">
                          <button
                            onClick={() => setEditingItem({ type: "announcements", data: { ...a } })}
                            className="p-1.5 text-muted-foreground hover:text-primary transition-colors rounded"
                          >
                            <Edit className="size-4" />
                          </button>
                          <button
                            onClick={() => setDeleteConfirm({ type: "announcements", id: a.id, name: a.title })}
                            className="p-1.5 text-muted-foreground hover:text-red-400 transition-colors rounded"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {announcements.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-muted-foreground">
                          No announcements currently posted.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 6: MEDIA BUCKET */}
          {activeTab === "media" && (
            <div className="space-y-6 font-mono text-xs">
              <div>
                <h2 className="text-xl font-bold font-display">Supabase Media Storage</h2>
                <p className="text-muted-foreground">
                  Upload image assets to the <code className="text-primary font-mono">cpc-media</code> storage bucket.
                </p>
              </div>

              <div className="border border-border bg-card/80 p-6 rounded space-y-4 max-w-xl shadow-sm">
                <h3 className="font-bold uppercase tracking-wider text-muted-foreground">Upload Asset</h3>
                <div className="space-y-3">
                  <div>
                    <label className="block text-muted-foreground mb-1">TARGET FOLDER</label>
                    <select
                      value={uploadingFolder}
                      onChange={(e) => setUploadingFolder(e.target.value as "team" | "mentors" | "events" | "general")}
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option value="events">events/</option>
                      <option value="team">team/</option>
                      <option value="mentors">mentors/</option>
                      <option value="general">general/</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-muted-foreground mb-1">SELECT FILE</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={submitting}
                      className="w-full border border-border bg-background p-2 rounded text-xs file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-xs file:font-mono file:bg-primary file:text-primary-foreground"
                    />
                  </div>

                  {uploadedUrl && (
                    <div className="p-3 border border-emerald-500/30 bg-emerald-500/10 rounded space-y-2">
                      <div className="text-[10px] text-emerald-400 font-bold flex items-center justify-between">
                        <span>ASSET UPLOADED:</span>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(uploadedUrl);
                            setCopySuccess(true);
                            setTimeout(() => setCopySuccess(false), 2000);
                          }}
                          className="text-[10px] underline hover:text-emerald-300 inline-flex items-center gap-1"
                        >
                          <Copy className="size-3" /> {copySuccess ? "COPIED!" : "COPY LINK"}
                        </button>
                      </div>
                      <input
                        type="text"
                        readOnly
                        value={uploadedUrl}
                        className="w-full bg-background border border-border p-1.5 text-[10px] font-mono rounded text-foreground"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: SITE SETTINGS */}
          {activeTab === "settings" && (
            <div className="space-y-6 font-mono text-xs">
              <div>
                <h2 className="text-xl font-bold font-display">Site Configuration</h2>
                <p className="text-muted-foreground">CMS-editable contact values and community links.</p>
              </div>

              <div className="border border-border bg-card/80 p-6 rounded space-y-4 max-w-2xl shadow-sm">
                <div className="space-y-4">
                  {[
                    { key: "club_name", label: "CLUB NAME", default: "Competitive Programming Club" },
                    { key: "short_name", label: "SHORT NAME", default: "CPC" },
                    { key: "university", label: "INSTITUTION", default: "Visvesvaraya Technological University" },
                    { key: "tagline", label: "TAGLINE", default: "THINK.CODE.COMPETE." },
                    { key: "contact_email", label: "CONTACT EMAIL", default: "cpclub.vtu@gmail.com" },
                    { key: "instagram", label: "INSTAGRAM URL", default: "https://www.instagram.com/cpc.vtu" },
                    { key: "linkedin", label: "LINKEDIN URL", default: "https://www.linkedin.com/company/competitive-programming-club-vtu/" },
                    { key: "whatsapp", label: "WHATSAPP URL", default: "https://chat.whatsapp.com/Ha0jj2kgbzmGaYrPTcDu5f" },
                    { key: "join_url", label: "GOOGLE REGISTRATION FORM URL", default: "https://docs.google.com/forms/d/e/1FAIpQLScFBb0fcrqpnAmhNlPxvdJuLs-aektiPrKmbLULimk9WNGjTQ/viewform" },
                    { key: "meeting_notice", label: "MEETING SCHEDULE NOTICE", default: "Schedule will be announced by the team." },
                  ].map((setting) => {
                    const existingRecord = settings.find((s) => s.key === setting.key);
                    const val = existingRecord?.value ?? setting.default;

                    return (
                      <div key={setting.key} className="space-y-1">
                        <label className="block text-muted-foreground font-semibold">{setting.label}</label>
                        <div className="flex gap-2">
                          <input
                            type="text"
                            defaultValue={val}
                            id={`setting-${setting.key}`}
                            className="flex-1 bg-background border border-border px-3 py-2 rounded text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                          />
                          <button
                            onClick={async () => {
                              const el = document.getElementById(`setting-${setting.key}`) as HTMLInputElement;
                              if (!el) return;
                              try {
                                await upsertSiteSettingAdmin(setting.key, el.value);
                                setStatusMessage({ type: "success", text: `Updated ${setting.label}` });
                                await loadAdminData();
                              } catch (err: unknown) {
                                setStatusMessage({ type: "error", text: err instanceof Error ? err.message : "Failed to update" });
                              }
                            }}
                            className="bg-primary text-primary-foreground px-4 py-2 rounded font-semibold hover:bg-primary/90 transition-colors"
                          >
                            SAVE
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 8: AUDIT LOGS */}
          {activeTab === "audit" && (
            <div className="space-y-4 font-mono text-xs">
              <div>
                <h2 className="text-xl font-bold font-display">System Audit Logs</h2>
                <p className="text-muted-foreground">
                  Chronological record of administrative operations stored in <code className="text-primary font-mono">audit_logs</code>.
                </p>
              </div>

              <div className="border border-border bg-card/80 rounded overflow-x-auto shadow-sm">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-border bg-accent/30 text-[10px] text-muted-foreground uppercase">
                      <th className="p-3">TIMESTAMP</th>
                      <th className="p-3">ACTION</th>
                      <th className="p-3">TABLE</th>
                      <th className="p-3">PERFORMED BY</th>
                      <th className="p-3">DETAILS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-[11px]">
                    {auditLogs.map((log) => (
                      <tr key={log.id} className="hover:bg-accent/20 transition-colors">
                        <td className="p-3 text-muted-foreground">{new Date(log.created_at).toLocaleString()}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded bg-primary/20 text-primary font-semibold text-[10px]">{log.action}</span>
                        </td>
                        <td className="p-3 font-semibold">{log.table_name}</td>
                        <td className="p-3 text-foreground">{log.user_email || "system"}</td>
                        <td className="p-3 text-muted-foreground font-mono text-[10px] max-w-xs truncate">
                          {log.details ? JSON.stringify(log.details) : "—"}
                        </td>
                      </tr>
                    ))}
                    {auditLogs.length === 0 && (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-muted-foreground">
                          No audit log entries recorded.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* EDIT MODAL DIALOG */}
      {editingItem && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-border max-w-xl w-full p-6 rounded-lg space-y-4 shadow-2xl font-mono text-xs max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center border-b border-border pb-3">
              <h3 className="text-base font-bold font-display uppercase">
                {editingItem.data.id ? "EDIT RECORD" : "CREATE NEW RECORD"} ({editingItem.type.toUpperCase()})
              </h3>
              <button
                onClick={() => setEditingItem(null)}
                className="text-muted-foreground hover:text-foreground text-sm p-1 rounded"
                aria-label="Close dialog"
              >
                ✕
              </button>
            </div>

            {validationError && (
              <div className="p-3 border border-red-500/40 bg-red-500/10 text-red-400 text-xs font-mono rounded flex items-center gap-2">
                <AlertTriangle className="size-4 shrink-0" />
                <span>{validationError}</span>
              </div>
            )}

            <form onSubmit={handleSaveItem} className="space-y-4">
              {editingItem.type === "events" && (
                <>
                  <div>
                    <label className="block text-muted-foreground mb-1">EVENT TITLE *</label>
                    <input
                      type="text"
                      required
                      value={(editingItem.data.title as string) || ""}
                      onChange={(e) => {
                        const newTitle = e.target.value;
                        const currentSlug = (editingItem.data.slug as string) || "";
                        const autoSlug = !editingItem.data.id && (!currentSlug || currentSlug === slugify((editingItem.data.title as string) || "")) ? slugify(newTitle) : currentSlug;
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, title: newTitle, slug: autoSlug },
                        });
                      }}
                      placeholder="e.g. 6-Hour Coding Marathon"
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground focus:ring-2 focus:ring-primary"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground mb-1">SLUG *</label>
                      <input
                        type="text"
                        required
                        value={(editingItem.data.slug as string) || ""}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, slug: e.target.value },
                          })
                        }
                        placeholder="e.g. coding-marathon-6hr"
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-1">CATEGORY *</label>
                      <select
                        value={(editingItem.data.category as string) || "minor"}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, category: e.target.value },
                          })
                        }
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      >
                        <option value="minor">minor</option>
                        <option value="major">major</option>
                        <option value="annual">annual</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground mb-1">STATUS *</label>
                      <select
                        value={(editingItem.data.status as string) || "planned"}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, status: e.target.value },
                          })
                        }
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      >
                        <option value="planned">planned</option>
                        <option value="upcoming">upcoming</option>
                        <option value="ongoing">ongoing</option>
                        <option value="completed">completed</option>
                        <option value="draft">draft</option>
                        <option value="archived">archived</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-1">EVENT DATE (NULL FOR PLANNED)</label>
                      <input
                        type="text"
                        value={(editingItem.data.event_date as string) || ""}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, event_date: e.target.value || null },
                          })
                        }
                        placeholder="Leave blank for TBA / PLANNED"
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-muted-foreground mb-1">DESCRIPTION</label>
                    <textarea
                      rows={3}
                      value={(editingItem.data.description as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, description: e.target.value },
                        })
                      }
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="evt-published"
                      checked={Boolean(editingItem.data.published)}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, published: e.target.checked },
                        })
                      }
                      className="size-4 accent-primary"
                    />
                    <label htmlFor="evt-published" className="font-semibold">PUBLISH EVENT PUBLICLY</label>
                  </div>
                </>
              )}

              {editingItem.type === "team" && (
                <>
                  <div>
                    <label className="block text-muted-foreground mb-1">FULL NAME *</label>
                    <input
                      type="text"
                      required
                      value={(editingItem.data.name as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, name: e.target.value },
                        })
                      }
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground mb-1">ROLE *</label>
                      <input
                        type="text"
                        required
                        value={(editingItem.data.role as string) || ""}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, role: e.target.value },
                          })
                        }
                        placeholder="e.g. President"
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-1">DIVISION / CATEGORY *</label>
                      <select
                        value={(editingItem.data.category as string) || "LEADERSHIP"}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, category: e.target.value },
                          })
                        }
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      >
                        <option value="FACULTY CO-ORDINATOR">FACULTY CO-ORDINATOR</option>
                        <option value="LEADERSHIP">LEADERSHIP</option>
                        <option value="TECHNICAL & CONTESTS">TECHNICAL & CONTESTS</option>
                        <option value="COMMUNITY & MEDIA">COMMUNITY & MEDIA</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1">PHOTO URL (NULL FOR PHOTO PENDING)</label>
                    <input
                      type="text"
                      value={(editingItem.data.photo_url as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, photo_url: e.target.value || null },
                        })
                      }
                      placeholder="https://..."
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="team-published"
                      checked={Boolean(editingItem.data.published)}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, published: e.target.checked },
                        })
                      }
                      className="size-4 accent-primary"
                    />
                    <label htmlFor="team-published" className="font-semibold">PUBLISH MEMBER PUBLICLY</label>
                  </div>
                </>
              )}

              {editingItem.type === "mentors" && (
                <>
                  <div>
                    <label className="block text-muted-foreground mb-1">MENTOR NAME *</label>
                    <input
                      type="text"
                      required
                      value={(editingItem.data.name as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, name: e.target.value },
                        })
                      }
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-muted-foreground mb-1">MENTOR TYPE / DESIGNATION *</label>
                      <input
                        type="text"
                        required
                        value={(editingItem.data.mentor_type as string) || "Competitive Programming Mentor"}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, mentor_type: e.target.value },
                          })
                        }
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      />
                    </div>
                    <div>
                      <label className="block text-muted-foreground mb-1">BIO / SUMMARY</label>
                      <input
                        type="text"
                        value={(editingItem.data.bio as string) || ""}
                        onChange={(e) =>
                          setEditingItem({
                            ...editingItem,
                            data: { ...editingItem.data, bio: e.target.value || null },
                          })
                        }
                        placeholder="Leave empty if pending"
                        className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="mentor-published"
                      checked={Boolean(editingItem.data.published)}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, published: e.target.checked },
                        })
                      }
                      className="size-4 accent-primary"
                    />
                    <label htmlFor="mentor-published" className="font-semibold">PUBLISH MENTOR PUBLICLY</label>
                  </div>
                </>
              )}

              {editingItem.type === "announcements" && (
                <>
                  <div>
                    <label className="block text-muted-foreground mb-1">ANNOUNCEMENT TITLE *</label>
                    <input
                      type="text"
                      required
                      value={(editingItem.data.title as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, title: e.target.value },
                        })
                      }
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1">CONTENT *</label>
                    <textarea
                      rows={3}
                      required
                      value={(editingItem.data.content as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, content: e.target.value },
                        })
                      }
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div>
                    <label className="block text-muted-foreground mb-1">LINK URL (OPTIONAL)</label>
                    <input
                      type="url"
                      value={(editingItem.data.link_url as string) || ""}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, link_url: e.target.value || null },
                        })
                      }
                      placeholder="https://..."
                      className="w-full bg-background border border-border px-3 py-2 rounded text-foreground"
                    />
                  </div>
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="checkbox"
                      id="ann-published"
                      checked={Boolean(editingItem.data.published)}
                      onChange={(e) =>
                        setEditingItem({
                          ...editingItem,
                          data: { ...editingItem.data, published: e.target.checked },
                        })
                      }
                      className="size-4 accent-primary"
                    />
                    <label htmlFor="ann-published" className="font-semibold">PUBLISH ANNOUNCEMENT</label>
                  </div>
                </>
              )}

              <div className="flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="px-4 py-2 border border-border text-muted-foreground hover:text-foreground rounded"
                >
                  CANCEL
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-4 py-2 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50 rounded flex items-center gap-2"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="size-3.5 animate-spin" /> SAVING...
                    </>
                  ) : (
                    "SAVE RECORD"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ACCESSIBLE CUSTOM DELETE CONFIRMATION MODAL */}
      {deleteConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-card border border-red-500/40 max-w-md w-full p-6 rounded-lg space-y-4 shadow-2xl font-mono text-xs">
            <div className="flex items-center gap-3 text-red-400">
              <AlertTriangle className="size-6 shrink-0" />
              <h3 className="text-base font-bold font-display tracking-tight text-foreground">Delete Record?</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Are you sure you want to delete <strong className="text-foreground">{deleteConfirm.name}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-3 border-t border-border">
              <button
                type="button"
                onClick={() => setDeleteConfirm(null)}
                className="px-4 py-2 border border-border text-muted-foreground hover:text-foreground rounded"
              >
                CANCEL
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 text-white font-semibold hover:bg-red-700 transition-colors disabled:opacity-50 rounded flex items-center gap-2"
              >
                {submitting ? (
                  <>
                    <RefreshCw className="size-3.5 animate-spin" /> DELETING...
                  </>
                ) : (
                  "DELETE PERMANENTLY"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
