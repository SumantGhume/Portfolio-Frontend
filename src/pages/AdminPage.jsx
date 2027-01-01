import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Layers,
  Code2,
  Briefcase,
  UserCog,
  Mail,
  Shield,
  LogOut,
  ExternalLink,
  Sun,
  Moon,
  Loader2,
  Menu,
  X,
  RefreshCw,
} from "lucide-react";
import api from "../api/client";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import { useToast } from "../context/ToastContext";
import ProjectsManager from "../components/admin/ProjectsManager";
import SkillsManager from "../components/admin/SkillsManager";
import TechManager from "../components/admin/TechManager";
import ExperienceManager from "../components/admin/ExperienceManager";
import ProfileManager from "../components/admin/ProfileManager";
import MessagesManager from "../components/admin/MessagesManager";

const NAV_TABS = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "skills", label: "Skills", icon: Layers },
  { id: "tech", label: "Languages & Tech", icon: Code2 },
  { id: "experience", label: "Journey", icon: Briefcase },
  { id: "profile", label: "Profile", icon: UserCog },
  { id: "messages", label: "Inbox", icon: Mail },
  { id: "security", label: "Security", icon: Shield },
];

export default function AdminPage() {
  const navigate = useNavigate();
  const { user, logout, loading: authLoading } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const toast = useToast();

  const [tab, setTab] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({});
  const [profile, setProfile] = useState(null);
  const [projects, setProjects] = useState([]);
  const [skillCategories, setSkillCategories] = useState([]);
  const [techItems, setTechItems] = useState([]);
  const [experiences, setExperiences] = useState([]);
  const [messages, setMessages] = useState([]);

  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/login", { replace: true });
    }
  }, [authLoading, user, navigate]);

  const loadAll = useCallback(async () => {
    try {
      const [statsRes, profRes, projRes, skillRes, techRes, expRes, msgRes] =
        await Promise.all([
          api.get("/portfolio/stats"),
          api.get("/profile"),
          api.get("/projects/admin/all"),
          api.get("/skills"),
          api.get("/tech"),
          api.get("/experiences"),
          api.get("/messages"),
        ]);

      setStats(statsRes.data.data || {});
      setProfile(profRes.data.data);
      setProjects(projRes.data.data || []);
      setSkillCategories(skillRes.data.data || []);
      setTechItems(techRes.data.data || []);
      setExperiences(expRes.data.data || []);
      setMessages(msgRes.data.data || []);
    } catch (err) {
      toast.error(err.friendlyMessage || "Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    if (user) loadAll();
  }, [user, loadAll]);

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setPwSaving(true);
    try {
      await api.post("/auth/change-password", pwForm);
      setPwForm({ currentPassword: "", newPassword: "" });
      toast.success("Password updated successfully!");
    } catch (err) {
      toast.error(err.friendlyMessage);
    } finally {
      setPwSaving(false);
    }
  };

  const handleSeedMissing = async () => {
    try {
      await api.post("/auth/seed-defaults");
      toast.success("Verified & populated any empty sections.");
      loadAll();
    } catch (err) {
      toast.error(err.friendlyMessage);
    }
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#050816]">
        <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 glass-panel border-r border-slate-200 dark:border-slate-800 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-5 flex items-center justify-between border-b border-slate-200 dark:border-slate-800">
          <div>
            <div className="font-display font-bold text-lg text-slate-900 dark:text-white">Portfolio CMS</div>
            <div className="text-[11px] font-mono-tech text-slate-500 truncate">{user.email}</div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_TABS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? "bg-slate-900 dark:bg-blue-600 text-white"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  {item.label}
                </span>
                {item.id === "messages" && stats.unreadMessages > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white">
                    {stats.unreadMessages}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-slate-200 dark:border-slate-800/80 space-y-1.5">
          <Link
            to="/"
            className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-slate-800/60"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Site
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium text-rose-500 hover:bg-rose-500/10"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 glass-nav px-5 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl glass-panel"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-display font-bold text-lg capitalize">
              {NAV_TABS.find((t) => t.id === tab)?.label}
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={loadAll}
              className="p-2 rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-500"
              title="Refresh data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-xl glass-panel text-slate-600 dark:text-slate-300"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </header>

        <main className="p-5 sm:p-8 max-w-7xl w-full mx-auto flex-1">
          {loading ? (
            <div className="py-24 flex justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
            </div>
          ) : (
            <>
              {tab === "overview" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: "Projects", value: stats.projects ?? 0, tab: "projects" },
                      { label: "Skill Categories", value: stats.skillCategories ?? 0, tab: "skills" },
                      { label: "Languages & Tech", value: stats.techItems ?? 0, tab: "tech" },
                      { label: "Unread Messages", value: stats.unreadMessages ?? 0, tab: "messages" },
                    ].map((card) => (
                      <button
                        key={card.label}
                        type="button"
                        onClick={() => setTab(card.tab)}
                        className="glass-panel rounded-xl p-5 text-left hover:border-blue-400 transition"
                      >
                        <div className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                          {card.value}
                        </div>
                        <div className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                          {card.label}
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="glass-panel rounded-xl p-6 space-y-4">
                    <h3 className="font-display font-bold text-lg">Quick Actions</h3>
                    <div className="flex flex-wrap gap-3">
                      <button onClick={() => setTab("projects")} className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold">
                        Manage Projects &amp; Images
                      </button>
                      <button onClick={() => setTab("tech")} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-blue-500">
                        Add Languages / Tools
                      </button>
                      <button onClick={() => setTab("skills")} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-semibold hover:border-blue-500">
                        Edit Skills
                      </button>
                      <button onClick={handleSeedMissing} className="px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-sm font-medium">
                        Fill Empty Defaults
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {tab === "projects" && (
                <ProjectsManager projects={projects} onRefresh={loadAll} />
              )}
              {tab === "skills" && (
                <SkillsManager categories={skillCategories} onRefresh={loadAll} />
              )}
              {tab === "tech" && <TechManager items={techItems} onRefresh={loadAll} />}
              {tab === "experience" && (
                <ExperienceManager items={experiences} onRefresh={loadAll} />
              )}
              {tab === "profile" && (
                <ProfileManager profile={profile} onRefresh={loadAll} />
              )}
              {tab === "messages" && (
                <MessagesManager messages={messages} onRefresh={loadAll} />
              )}
              {tab === "security" && (
                <form
                  onSubmit={handlePasswordChange}
                  className="max-w-lg glass-panel rounded-2xl p-6 space-y-4"
                >
                  <h2 className="font-display text-xl font-bold">Change Admin Password</h2>
                  <div>
                    <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                      Current Password
                    </label>
                    <input
                      type="password"
                      required
                      value={pwForm.currentPassword}
                      onChange={(e) => setPwForm({ ...pwForm, currentPassword: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                      New Password (min 6 chars)
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={pwForm.newPassword}
                      onChange={(e) => setPwForm({ ...pwForm, newPassword: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={pwSaving}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold"
                  >
                    {pwSaving && <Loader2 className="w-4 h-4 animate-spin" />}
                    Update Password
                  </button>
                </form>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
