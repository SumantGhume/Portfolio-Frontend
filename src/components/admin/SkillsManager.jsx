import { useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2 } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";
import { CATEGORY_ICON_OPTIONS, DynamicIcon } from "../ui/IconMap";

const EMPTY_CATEGORY = {
  title: "",
  description: "",
  icon: "Code2",
  accentColor: "#38bdf8",
  order: 0,
  skills: [],
};

export default function SkillsManager({ categories, onRefresh }) {
  const toast = useToast();
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_CATEGORY);
  const [newSkill, setNewSkill] = useState({ name: "", level: 85, color: "#38bdf8", years: "" });
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setForm({ ...EMPTY_CATEGORY, order: categories.length + 1, skills: [] });
    setEditing("new");
  };

  const openEdit = (cat) => {
    setForm({
      title: cat.title || "",
      description: cat.description || "",
      icon: cat.icon || "Code2",
      accentColor: cat.accentColor || "#38bdf8",
      order: cat.order || 0,
      skills: (cat.skills || []).map((s) => ({ ...s })),
    });
    setEditing(cat);
  };

  const addSkillRow = () => {
    if (!newSkill.name.trim()) return;
    setForm((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          name: newSkill.name.trim(),
          level: Number(newSkill.level) || 80,
          color: newSkill.color || prev.accentColor,
          years: newSkill.years.trim(),
        },
      ],
    }));
    setNewSkill({ name: "", level: 85, color: form.accentColor || "#38bdf8", years: "" });
  };

  const updateSkillRow = (idx, field, val) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.map((s, i) => (i === idx ? { ...s, [field]: val } : s)),
    }));
  };

  const removeSkillRow = (idx) => {
    setForm((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== idx),
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        ...form,
        order: Number(form.order) || 0,
        skills: form.skills.map((s) => ({
          name: s.name.trim(),
          level: Math.min(100, Math.max(0, Number(s.level) || 0)),
          color: s.color || "#38bdf8",
          years: s.years || "",
        })),
      };

      if (editing === "new") {
        await api.post("/skills", payload);
        toast.success("Skill category created!");
      } else {
        await api.put(`/skills/${editing._id}`, payload);
        toast.success("Skill category updated!");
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
    if (!window.confirm(`Delete skill category "${title}"?`)) return;
    try {
      await api.delete(`/skills/${id}`);
      toast.success("Category deleted.");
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
            Skill Categories Manager
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Organize skills into categories with custom icons, colors, and proficiency sliders.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-sky-500/25"
        >
          <Plus className="w-4 h-4" />
          Add Category
        </button>
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="glass-panel rounded-3xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5 my-auto border border-sky-500/30"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {editing === "new" ? "New Skill Category" : "Edit Skill Category"}
              </h3>
              <button type="button" onClick={() => setEditing(null)} className="p-2 rounded-xl hover:bg-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  Title *
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                    Icon
                  </label>
                  <select
                    value={form.icon}
                    onChange={(e) => setForm({ ...form, icon: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                  >
                    {CATEGORY_ICON_OPTIONS.map((ic) => (
                      <option key={ic} value={ic}>{ic}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                    Accent
                  </label>
                  <input
                    type="color"
                    value={form.accentColor}
                    onChange={(e) => setForm({ ...form, accentColor: e.target.value })}
                    className="w-full h-10 rounded-xl bg-transparent border border-slate-300 dark:border-slate-700 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                Description
              </label>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            {/* Nested skills editor */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono-tech uppercase text-slate-500">
                Skills inside this category ({form.skills.length})
              </h4>

              <div className="space-y-2">
                {form.skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-100/70 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2"
                  >
                    <input
                      value={skill.name}
                      onChange={(e) => updateSkillRow(idx, "name", e.target.value)}
                      className="flex-1 min-w-[140px] px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm"
                    />
                    <input
                      value={skill.years || ""}
                      onChange={(e) => updateSkillRow(idx, "years", e.target.value)}
                      placeholder="1 yr"
                      className="w-20 px-2 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min={10}
                        max={100}
                        value={skill.level}
                        onChange={(e) => updateSkillRow(idx, "level", Number(e.target.value))}
                        className="w-24 accent-sky-500"
                      />
                      <span className="text-xs font-mono-tech w-9 text-right">{skill.level}%</span>
                    </div>
                    <input
                      type="color"
                      value={skill.color || "#38bdf8"}
                      onChange={(e) => updateSkillRow(idx, "color", e.target.value)}
                      className="w-8 h-8 rounded cursor-pointer"
                    />
                    <button
                      type="button"
                      onClick={() => removeSkillRow(idx)}
                      className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/15"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              {/* Add new skill inline */}
              <div className="p-3 rounded-xl border border-dashed border-sky-500/40 bg-sky-500/5 flex flex-wrap items-center gap-2">
                <input
                  value={newSkill.name}
                  onChange={(e) => setNewSkill({ ...newSkill, name: e.target.value })}
                  placeholder="Add skill name..."
                  className="flex-1 min-w-[140px] px-3 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkillRow();
                    }
                  }}
                />
                <input
                  value={newSkill.years}
                  onChange={(e) => setNewSkill({ ...newSkill, years: e.target.value })}
                  placeholder="Years"
                  className="w-20 px-2.5 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs"
                />
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={newSkill.level}
                  onChange={(e) => setNewSkill({ ...newSkill, level: e.target.value })}
                  className="w-16 px-2 py-1.5 rounded-lg bg-white/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-xs"
                />
                <button
                  type="button"
                  onClick={addSkillRow}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-sky-500 text-white text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" /> Add
                </button>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="px-5 py-2.5 rounded-xl glass-panel text-sm font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Category
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {categories.map((cat) => (
          <div key={cat._id} className="glass-panel rounded-2xl p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${cat.accentColor || "#38bdf8"}22` }}
                >
                  <DynamicIcon
                    name={cat.icon}
                    className="w-5 h-5"
                    style={{ color: cat.accentColor || "#38bdf8" }}
                  />
                </div>
                <div>
                  <h3 className="font-display font-bold text-slate-900 dark:text-white">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-500">{cat.description}</p>
                </div>
              </div>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => openEdit(cat)}
                  className="p-1.5 rounded-lg bg-sky-500/10 text-sky-500"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(cat._id, cat.title)}
                  className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {(cat.skills || []).map((s) => (
                <span
                  key={s._id || s.name}
                  className="px-2.5 py-1 rounded-full text-xs font-mono-tech bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-200"
                >
                  {s.name} · {s.level}%
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
