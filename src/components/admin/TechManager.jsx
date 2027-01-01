import { useState } from "react";
import { Plus, Trash2, Pencil, Loader2, X } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";

const GROUPS = [
  "Language",
  "Frontend",
  "Backend",
  "Database",
  "AI & LLM",
  "Cloud & DevOps",
  "API & Integration",
  "Tool",
];

const EMPTY = { name: "", group: "Language", proficiency: 85, color: "#38bdf8", order: 0 };

export default function TechManager({ items, onRefresh }) {
  const toast = useToast();
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    setSaving(true);
    try {
      const payload = {
        ...form,
        name: form.name.trim(),
        proficiency: Number(form.proficiency) || 80,
        order: Number(form.order) || 0,
      };
      if (editingId) {
        await api.put(`/tech/${editingId}`, payload);
        toast.success("Technology updated!");
      } else {
        await api.post("/tech", payload);
        toast.success("Technology added to 3D Globe!");
      }
      setForm(EMPTY);
      setEditingId(null);
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item) => {
    setEditingId(item._id);
    setForm({
      name: item.name,
      group: item.group || "Language",
      proficiency: item.proficiency || 80,
      color: item.color || "#38bdf8",
      order: item.order || 0,
    });
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Remove "${name}"?`)) return;
    try {
      await api.delete(`/tech/${id}`);
      toast.success("Removed.");
      onRefresh();
    } catch (err) {
      toast.error(err.friendlyMessage);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Programming Languages &amp; Tech Stack
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Everything here populates both the interactive 3D Tech Globe and the filterable skills grid.
        </p>
      </div>

      {/* Quick Add / Edit Bar */}
      <form onSubmit={handleSubmit} className="glass-panel rounded-2xl p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-semibold text-sm text-slate-900 dark:text-white">
            {editingId ? "Edit Technology" : "Quick Add Language / Tool"}
          </h3>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
              className="text-xs text-slate-500 inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Cancel
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div className="sm:col-span-4">
            <label className="block text-[11px] font-mono-tech uppercase text-slate-500 mb-1">
              Name *
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="e.g., Go, Rust, Docker, GraphQL"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
            />
          </div>
          <div className="sm:col-span-3">
            <label className="block text-[11px] font-mono-tech uppercase text-slate-500 mb-1">
              Group
            </label>
            <select
              value={form.group}
              onChange={(e) => setForm({ ...form, group: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
            >
              {GROUPS.map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-mono-tech uppercase text-slate-500 mb-1">
              Level ({form.proficiency}%)
            </label>
            <input
              type="range"
              min={10}
              max={100}
              value={form.proficiency}
              onChange={(e) => setForm({ ...form, proficiency: e.target.value })}
              className="w-full accent-sky-500"
            />
          </div>
          <div className="sm:col-span-1">
            <label className="block text-[11px] font-mono-tech uppercase text-slate-500 mb-1">
              Color
            </label>
            <input
              type="color"
              value={form.color}
              onChange={(e) => setForm({ ...form, color: e.target.value })}
              className="w-full h-10 rounded-xl cursor-pointer"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
              {editingId ? "Update" : "Add"}
            </button>
          </div>
        </div>
      </form>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
        {items.map((item) => (
          <div
            key={item._id}
            className="glass-panel rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0 flex items-center gap-3">
              <span
                className="w-3 h-3 rounded-full shrink-0"
                style={{
                  backgroundColor: item.color || "#38bdf8",
                  boxShadow: `0 0 10px ${item.color || "#38bdf8"}`,
                }}
              />
              <div className="min-w-0">
                <div className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                  {item.name}
                </div>
                <div className="text-[11px] font-mono-tech text-slate-500">
                  {item.group} · {item.proficiency}%
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(item)}
                className="p-1.5 rounded-lg hover:bg-sky-500/15 text-sky-500"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id, item.name)}
                className="p-1.5 rounded-lg hover:bg-rose-500/15 text-rose-500"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
