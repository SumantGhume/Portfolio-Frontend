import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Search, Sparkles, X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import TiltCard3D from "../three/TiltCard3D";

export default function ProjectsSection({ projects = [] }) {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [galleryIdx, setGalleryIdx] = useState(0);

  const categories = useMemo(() => {
    const unique = new Set(projects.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = category === "All" || p.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        p.title?.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        (p.tags || []).some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [projects, category, search]);

  const openModal = (project) => {
    setSelected(project);
    setGalleryIdx(0);
  };

  const activeImages = selected
    ? Array.from(new Set([selected.image, ...(selected.gallery || [])].filter(Boolean)))
    : [];

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-cyber-grid">
      <div className="pointer-events-none absolute top-20 right-1/4 w-[420px] h-[420px] rounded-full bg-purple-500/12 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block text-xs font-mono-tech uppercase tracking-[0.22em] text-sky-500 dark:text-sky-400 mb-3">
            Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Production platforms, enterprise SAP &amp; payment integrations, AI pipelines, and full-stack builds. Click any card for the full breakdown.
          </p>
        </motion.div>

        {/* Controls: Category Pills + Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold tracking-wide transition border ${
                  category === cat
                    ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-transparent shadow-lg shadow-sky-500/25"
                    : "glass-panel text-slate-700 dark:text-slate-300 hover:border-sky-500/40"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or stack..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full glass-panel text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500/60"
            />
          </div>
        </div>

        {/* Projects 3D Grid */}
        {filtered.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center text-slate-500 dark:text-slate-400">
            No projects match your current filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project, idx) => (
              <motion.div
                key={project._id || project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: (idx % 3) * 0.08 }}
                className="h-full"
              >
                <TiltCard3D
                  maxTilt={8}
                  className="h-full rounded-3xl cursor-pointer"
                  onClick={() => openModal(project)}
                >
                  <article className="glass-panel rounded-3xl overflow-hidden h-full flex flex-col group border hover:border-sky-500/40 transition-colors">
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden bg-slate-900">
                      <img
                        src={project.image || "/images/project-placeholder.png"}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />

                      {/* Badges */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        {project.featured ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/90 text-slate-950 shadow">
                            <Sparkles className="w-3 h-3" />
                            Featured
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-medium bg-slate-950/75 text-sky-300 border border-sky-400/30 backdrop-blur-md">
                          {project.category}
                        </span>
                      </div>

                      {project.year && (
                        <span className="absolute bottom-3 left-4 text-xs font-mono-tech text-slate-200">
                          {project.year}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug mb-2 group-hover:text-sky-500 dark:group-hover:text-sky-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                        {(project.tags || []).slice(0, 5).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-slate-200/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300"
                          >
                            {tag}
                          </span>
                        ))}
                        {(project.tags || []).length > 5 && (
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-mono-tech text-slate-500">
                            +{project.tags.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Footer Actions */}
                      <div className="pt-3.5 border-t border-slate-200/70 dark:border-slate-800/80 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400">
                          View details
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                        <div
                          className="flex items-center gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="GitHub repository"
                              className="p-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition"
                            >
                              <FiGithub className="w-4 h-4" />
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="Live Demo"
                              className="p-2 rounded-lg hover:bg-slate-200/60 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-sky-500 transition"
                            >
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl glass-panel border border-sky-500/30 shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/75 text-white hover:bg-slate-900 border border-white/20 transition"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Gallery Banner */}
              <div className="relative h-56 sm:h-72 bg-slate-950 shrink-0">
                <img
                  src={activeImages[galleryIdx] || "/images/project-placeholder.png"}
                  alt={selected.title}
                  className="w-full h-full object-cover"
                />
                {activeImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setGalleryIdx((i) => (i - 1 + activeImages.length) % activeImages.length)
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-sky-500 transition"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGalleryIdx((i) => (i + 1) % activeImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-slate-950/70 text-white hover:bg-sky-500 transition"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
                <div className="absolute bottom-3 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono-tech bg-sky-500 text-white">
                    {selected.category}
                  </span>
                  {selected.year && (
                    <span className="px-3 py-1 rounded-full text-xs font-mono-tech bg-slate-950/75 text-slate-100">
                      {selected.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {selected.title}
                </h3>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selected.longDescription || selected.description}
                </p>

                {(selected.metrics || []).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selected.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/25"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-mono-tech uppercase tracking-widest text-slate-500 mb-2.5">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(selected.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono-tech bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-lg shadow-sky-500/25"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/50"
                    >
                      <FiGithub className="w-4 h-4" />
                      View Source Code
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
