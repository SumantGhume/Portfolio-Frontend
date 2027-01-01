import { useEffect, useState } from "react";
import { Loader2, Save, Plus, Trash2 } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";
import ImageUploader from "./ImageUploader";

export default function ProfileManager({ profile, onRefresh }) {
  const toast = useToast();
  const [form, setForm] = useState(null);
  const [pillsText, setPillsText] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setForm({
        ...profile,
        stats: (profile.stats || []).map((s) => ({ ...s })),
        socials: (profile.socials || []).map((s) => ({ ...s })),
        passions: (profile.passions || []).map((p) => ({ ...p })),
      });
      setPillsText((profile.heroTechPills || []).join(", "));
    }
  }, [profile]);

  if (!form) return null;

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put("/profile", {
        ...form,
        heroTechPills: pillsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      });
      toast.success("Profile updated!");
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    } finally {
      setSaving(false);
    }
  };

  const updateArrayItem = (key, idx, field, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].map((item, i) => (i === idx ? { ...item, [field]: value } : item)),
    }));
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Profile &amp; Site Settings
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Update hero copy, images, contact info, stats, and social links.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-sky-500/25"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Profile
        </button>
      </div>

      <div className="glass-panel rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Brand Name</label>
          <input value={form.brandName || ""} onChange={(e) => setForm({ ...form, brandName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Full Name</label>
          <input value={form.fullName || ""} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Role Badge</label>
          <input value={form.roleBadge || ""} onChange={(e) => setForm({ ...form, roleBadge: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Headline Prefix</label>
          <input value={form.headlinePrefix || ""} onChange={(e) => setForm({ ...form, headlinePrefix: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Headline Highlight (Gradient)</label>
          <input value={form.headlineHighlight || ""} onChange={(e) => setForm({ ...form, headlineHighlight: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Headline Suffix</label>
          <input value={form.headlineSuffix || ""} onChange={(e) => setForm({ ...form, headlineSuffix: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Hero Tech Pills (comma-separated)</label>
          <input value={pillsText} onChange={(e) => setPillsText(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Hero Bio</label>
          <textarea rows={3} value={form.bio || ""} onChange={(e) => setForm({ ...form, bio: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div className="md:col-span-2">
          <ImageUploader
            label="Profile Photo"
            value={form.profileImage || ""}
            onChange={(url) => setForm({ ...form, profileImage: url })}
          />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Email</label>
          <input value={form.email || ""} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Phone</label>
          <input value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Location</label>
          <input value={form.location || ""} onChange={(e) => setForm({ ...form, location: e.target.value })} className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div>
          <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Resume Download URL</label>
          <input value={form.resumeUrl || ""} onChange={(e) => setForm({ ...form, resumeUrl: e.target.value })} placeholder="https://drive.google.com/..." className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
        </div>
        <div className="md:col-span-2 flex items-center gap-3">
          <input
            type="checkbox"
            id="avail"
            checked={Boolean(form.availableForWork)}
            onChange={(e) => setForm({ ...form, availableForWork: e.target.checked })}
            className="w-4 h-4 accent-emerald-500"
          />
          <label htmlFor="avail" className="text-sm font-medium">Show &quot;Available for opportunities&quot; status</label>
        </div>
      </div>

      {/* Stats */}
      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base">Highlight Stats</h3>
          <button
            type="button"
            onClick={() => setForm({ ...form, stats: [...form.stats, { value: "10+", label: "Metric" }] })}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-500 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add Stat
          </button>
        </div>
        {form.stats.map((st, idx) => (
          <div key={idx} className="flex gap-2">
            <input value={st.value} onChange={(e) => updateArrayItem("stats", idx, "value", e.target.value)} placeholder="15+" className="w-28 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
            <input value={st.label} onChange={(e) => updateArrayItem("stats", idx, "label", e.target.value)} placeholder="Projects" className="flex-1 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
            <button type="button" onClick={() => setForm({ ...form, stats: form.stats.filter((_, i) => i !== idx) })} className="p-2 text-rose-500"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div className="glass-panel rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base">Social Links</h3>
          <button
            type="button"
            onClick={() => setForm({ ...form, socials: [...form.socials, { name: "GitHub", url: "", icon: "github" }] })}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500/15 text-sky-500 text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add Social
          </button>
        </div>
        {form.socials.map((soc, idx) => (
          <div key={idx} className="flex flex-wrap sm:flex-nowrap gap-2">
            <input value={soc.name} onChange={(e) => updateArrayItem("socials", idx, "name", e.target.value)} placeholder="GitHub" className="w-32 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
            <input value={soc.icon} onChange={(e) => updateArrayItem("socials", idx, "icon", e.target.value)} placeholder="github" className="w-28 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
            <input value={soc.url} onChange={(e) => updateArrayItem("socials", idx, "url", e.target.value)} placeholder="https://..." className="flex-1 px-3 py-2 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm" />
            <button type="button" onClick={() => setForm({ ...form, socials: form.socials.filter((_, i) => i !== idx) })} className="p-2 text-rose-500"><Trash2 className="w-4 h-4" /></button>
          </div>
        ))}
      </div>
    </form>
  );
}
