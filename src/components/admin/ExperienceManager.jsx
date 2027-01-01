import { useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";

const TYPES = ["Experience", "Education", "Publication", "Achievement", "Project"];
const EMPTY = {
  type: "Experience",
  year: "",
  title: "",
  organization: "",
  location: "",
  badge: "",
  description: "",
  highlightsText: "",
  color: "#38bdf8",
  order: 0,
};

export default function ExperienceManager({ items, onRefresh }) {
  const toast = useToast();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setForm({ ...EMPTY, order: items.length + 1 });
    setEditing("new");
  };

  const openEdit = (item) => {
    setForm({
      type: item.type || "Experience",
      year: item.year || "",
      title: item.title || "",
      organization: item.organization || "",
      location: item.location || "",
      badge: item.badge || "",
      description: item.description || "",
      highlightsText: (item.highlights || []).join("\n"),
      color: item.color || "#38bdf8",
      order: item.order || 0,
    });
    setEditing(item);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        highlights: form.highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        order: Number(form.order) || 0,
      };
      if (editing === "new") {
        await api.post("/experiences", payload);
        toast.success("Journey item added!");
      } else {
        await api.put(`/experiences/${editing._id}`, payload);
        toast.success("Journey item updated!");
      }
      setEditing(null);
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    try {
      await api.delete(`/experiences/${id}`);
      toast.success("Deleted.");
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Journey &amp; Experience Manager
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Manage work experience, education, publications, and achievements.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-sky-500/25"
        >
          <Plus className="w-4 h-4" /> Add Entry
        </button>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="glass-panel rounded-3xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4 my-auto border border-sky-500/30"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold">
                {editing === "new" ? "New Journey Entry" : "Edit Journey Entry"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="p-2 rounded-xl hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                >
                  {TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Year / Dates *</label>
                <input
                  required
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: e.target.value })}
                  placeholder="Oct 2025 – Present"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Color</label>
                  <input
                    type="color"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-full h-10 rounded-xl cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Order</label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="w-full px-2 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Title / Role *</label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Company / Org</label>
                <input
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Location / Meta</label>
                <input
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Badge (optional)</label>
                <input
                  value={form.badge}
                  onChange={(e) => setForm({ ...form, badge: e.target.value })}
                  placeholder="Current Role / Top 10"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">Description *</label>
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                Bullet Highlights (one per line)
              </label>
              <textarea
                rows={3}
                value={form.highlightsText}
                onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditing(null)} className="px-5 py-2.5 rounded-xl glass-panel text-sm">
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Entry
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="glass-panel rounded-2xl p-5 flex flex-wrap sm:flex-nowrap items-start justify-between gap-4">
            <div className="space-y-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-2 py-0.5 rounded-full text-[11px] font-mono-tech font-semibold"
                  style={{ color: item.color, backgroundColor: `${item.color}20` }}
                >
                  {item.type}
                </span>
                <span className="text-xs font-mono-tech text-slate-500">{item.year}</span>
              </div>
              <h3 className="font-display font-bold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-xs text-sky-500 font-medium">{item.organization}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
            </div>
            <div className="flex gap-1.5 shrink-0">
              <button onClick={() => openEdit(item)} className="p-2 rounded-lg bg-sky-500/10 text-sky-500">
                <Pencil className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(item._id, item.title)} className="p-2 rounded-lg bg-rose-500/10 text-rose-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
