import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Search, X, ChevronLeft, ChevronRight, ArrowUpRight, Sparkles } from "lucide-react";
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
    <section
      id="projects"
      className="py-24 bg-[#fafaf9] dark:bg-[#0b1222] bg-theme-grid border-t border-stone-200/80 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-20 right-1/4 w-96 h-96 rounded-full bg-teal-200/25 dark:bg-sky-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-10 left-1/4 w-80 h-80 rounded-full bg-orange-200/20 dark:bg-indigo-500/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] badge-accent mb-3">
            Selected Work
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-slate-100 mb-3">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-stone-600 dark:text-slate-400 text-base">
            Real-world platforms, enterprise SAP &amp; payment integrations, AI pipelines, and full-stack builds.
          </p>
        </motion.div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
                  category === cat
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 dark:from-sky-500 dark:to-indigo-500 text-white border-transparent shadow-sm"
                    : "bg-white dark:bg-slate-800 text-stone-600 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-teal-400 dark:hover:border-sky-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative md:w-72">
            <Search className="w-4 h-4 text-orange-500 dark:text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search projects or stack..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white dark:bg-slate-800 border border-orange-200 dark:border-slate-700 text-sm text-stone-900 dark:text-white placeholder:text-stone-400 focus:outline-none focus:border-orange-500 dark:focus:border-slate-300"
            />
          </div>
        </div>

        {/* Projects Grid */}
        {filtered.length === 0 ? (
          <div className="theme-card rounded-2xl p-12 text-center text-stone-500 dark:text-slate-400">
            No projects match your current filter.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filtered.map((project, idx) => (
              <motion.div
                key={project._id || project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: (idx % 3) * 0.06 }}
                className="h-full"
              >
                <TiltCard3D
                  maxTilt={7}
                  className="h-full rounded-2xl cursor-pointer"
                  onClick={() => openModal(project)}
                >
                  <article className="theme-card rounded-2xl overflow-hidden h-full flex flex-col group">
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden bg-orange-50 dark:bg-slate-800">
                      <img
                        src={project.image || "/images/project-placeholder.png"}
                        alt={project.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        {project.featured ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500 text-stone-950 shadow">
                            <Sparkles className="w-3 h-3" />
                            Featured
                          </span>
                        ) : (
                          <span />
                        )}
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-mono-tech font-semibold bg-white/95 dark:bg-slate-900/90 text-teal-700 dark:text-sky-300 shadow-xs">
                          {project.category}
                        </span>
                      </div>

                      {project.year && (
                        <span className="absolute bottom-3 left-4 text-xs font-mono-tech font-semibold text-white">
                          {project.year}
                        </span>
                      )}
                    </div>

                    {/* Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white leading-snug mb-2 group-hover:text-orange-600 dark:group-hover:text-slate-200 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-stone-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                        {project.description}
                      </p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                        {(project.tags || []).slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech bg-orange-50 dark:bg-slate-800 text-orange-800 dark:text-slate-300 border border-orange-200/80 dark:border-slate-700"
                          >
                            {tag}
                          </span>
                        ))}
                        {(project.tags || []).length > 4 && (
                          <span className="px-2 py-0.5 text-[11px] font-mono-tech text-stone-400">
                            +{project.tags.length - 4}
                          </span>
                        )}
                      </div>

                      {/* Footer */}
                      <div className="pt-3.5 border-t border-orange-100 dark:border-slate-800 flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-600 dark:text-slate-200">
                          View details
                          <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                        <div
                          className="flex items-center gap-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label="GitHub repository"
                              className="p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-slate-800 text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-white transition"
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
                              className="p-2 rounded-lg hover:bg-orange-50 dark:hover:bg-slate-800 text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-white transition"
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
            className="fixed inset-0 z-50 bg-stone-950/65 dark:bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 18 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl rounded-3xl theme-card shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-stone-900/80 text-white hover:bg-orange-600 dark:hover:bg-slate-700 transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-56 sm:h-72 bg-stone-200 dark:bg-slate-800 shrink-0">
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 text-white"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setGalleryIdx((i) => (i + 1) % activeImages.length)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/65 text-white"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="p-6 sm:p-8 overflow-y-auto space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono-tech font-semibold badge-accent">
                    {selected.category}
                  </span>
                  {selected.year && (
                    <span className="text-xs font-mono-tech text-stone-500 dark:text-slate-400">
                      {selected.year}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-stone-900 dark:text-white">
                  {selected.title}
                </h3>

                <p className="text-stone-600 dark:text-slate-300 leading-relaxed">
                  {selected.longDescription || selected.description}
                </p>

                {(selected.metrics || []).length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {selected.metrics.map((m) => (
                      <span
                        key={m}
                        className="px-3 py-1 rounded-full text-xs font-semibold badge-accent"
                      >
                        {m}
                      </span>
                    ))}
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-mono-tech uppercase tracking-wider text-stone-400 mb-2">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {(selected.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-xs font-mono-tech bg-orange-50 dark:bg-slate-800 text-stone-800 dark:text-slate-200 border border-orange-200/70 dark:border-slate-700"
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
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-primary text-sm font-bold"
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
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full btn-secondary text-sm font-semibold"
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
