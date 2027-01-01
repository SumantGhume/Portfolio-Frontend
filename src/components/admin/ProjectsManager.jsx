import { useState } from "react";
import { Plus, Pencil, Trash2, X, Loader2, Star, Eye, EyeOff, ExternalLink } from "lucide-react";
import api from "../../api/client";
import { useToast } from "../../context/ToastContext";
import ImageUploader from "./ImageUploader";

const EMPTY_FORM = {
  title: "",
  description: "",
  longDescription: "",
  image: "/images/project-placeholder.png",
  imagePublicId: "",
  galleryText: "",
  tagsText: "",
  metricsText: "",
  category: "Full Stack",
  year: new Date().getFullYear().toString(),
  liveUrl: "",
  githubUrl: "",
  featured: false,
  published: true,
  order: 0,
};

export default function ProjectsManager({ projects, onRefresh }) {
  const toast = useToast();
  const [editing, setEditing] = useState(null); // null | "new" | project object
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const openNew = () => {
    setForm({ ...EMPTY_FORM, order: projects.length + 1 });
    setEditing("new");
  };

  const openEdit = (p) => {
    setForm({
      title: p.title || "",
      description: p.description || "",
      longDescription: p.longDescription || "",
      image: p.image || "",
      imagePublicId: p.imagePublicId || "",
      galleryText: (p.gallery || []).join("\n"),
      tagsText: (p.tags || []).join(", "),
      metricsText: (p.metrics || []).join(", "),
      category: p.category || "Full Stack",
      year: p.year || "",
      liveUrl: p.liveUrl || "",
      githubUrl: p.githubUrl || "",
      featured: Boolean(p.featured),
      published: p.published !== false,
      order: p.order || 0,
    });
    setEditing(p);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        longDescription: form.longDescription.trim(),
        image: form.image || "/images/project-placeholder.png",
        imagePublicId: form.imagePublicId || "",
        gallery: form.galleryText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        tags: form.tagsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        metrics: form.metricsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        category: form.category.trim() || "Full Stack",
        year: form.year.trim(),
        liveUrl: form.liveUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        featured: form.featured,
        published: form.published,
        order: Number(form.order) || 0,
      };

      if (editing === "new") {
        await api.post("/projects", payload);
        toast.success("Project added!");
      } else {
        await api.put(`/projects/${editing._id}`, payload);
        toast.success("Project updated!");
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
    if (!window.confirm(`Delete project "${title}"?`)) return;
    try {
      await api.delete(`/projects/${id}`);
      toast.success("Project deleted.");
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
            Projects Manager
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Add projects, upload cover images, manage tags, featured status, and links.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-sky-500/25"
        >
          <Plus className="w-4 h-4" />
          Add Project
        </button>
      </div>

      {/* Form Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <form
            onSubmit={handleSave}
            className="glass-panel rounded-3xl p-6 sm:p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-5 my-auto border border-sky-500/30"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                {editing === "new" ? "Add New Project" : "Edit Project"}
              </h3>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="p-2 rounded-xl hover:bg-slate-200 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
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

              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  Category
                </label>
                <input
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  placeholder="Full Stack / Enterprise / AI & LLM"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                    Year
                  </label>
                  <input
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                    Order
                  </label>
                  <input
                    type="number"
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                  />
                </div>
              </div>
            </div>

            <ImageUploader
              label="Cover Image"
              value={form.image}
              onChange={(url, publicId) =>
                setForm({ ...form, image: url, imagePublicId: publicId })
              }
            />

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                Short Summary *
              </label>
              <textarea
                required
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                Detailed Case Study Description
              </label>
              <textarea
                rows={3}
                value={form.longDescription}
                onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  Tech Tags (comma-separated)
                </label>
                <input
                  value={form.tagsText}
                  onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                  placeholder="React, Node.js, MongoDB"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  Key Metrics (comma-separated)
                </label>
                <input
                  value={form.metricsText}
                  onChange={(e) => setForm({ ...form, metricsText: e.target.value })}
                  placeholder="Multi-Tenant, Live Webhooks"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  GitHub URL
                </label>
                <input
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  placeholder="https://github.com/..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                  Live Demo URL
                </label>
                <input
                  value={form.liveUrl}
                  onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono-tech uppercase text-slate-500 mb-1">
                Extra Gallery Image URLs (one per line)
              </label>
              <textarea
                rows={2}
                value={form.galleryText}
                onChange={(e) => setForm({ ...form, galleryText: e.target.value })}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-100/80 dark:bg-slate-900/70 border border-slate-300 dark:border-slate-700 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6">
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-amber-500"
                />
                Featured project
              </label>
              <label className="flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="w-4 h-4 accent-emerald-500"
                />
                Published publicly
              </label>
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
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold disabled:opacity-60"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Project
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Projects List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {projects.map((p) => (
          <div
            key={p._id}
            className="glass-panel rounded-2xl overflow-hidden flex flex-col border hover:border-sky-500/40 transition"
          >
            <div className="relative h-36 bg-slate-900">
              <img
                src={p.image || "/images/project-placeholder.png"}
                alt={p.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 left-2 flex gap-1.5">
                {p.featured && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500 text-slate-950">
                    <Star className="w-3 h-3" /> Featured
                  </span>
                )}
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    p.published !== false
                      ? "bg-emerald-500/90 text-white"
                      : "bg-slate-800 text-slate-300"
                  }`}
                >
                  {p.published !== false ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                  {p.published !== false ? "Live" : "Draft"}
                </span>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col">
              <div className="flex items-start justify-between gap-2 mb-1">
                <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white line-clamp-1">
                  {p.title}
                </h3>
                <span className="text-[11px] font-mono-tech text-sky-500 shrink-0">
                  {p.category}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
                {p.description}
              </p>

              <div className="flex items-center justify-between mt-auto pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-1.5">
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500"
                      title="Live URL"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 hover:bg-sky-500/20"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p._id, p.title)}
                    className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
