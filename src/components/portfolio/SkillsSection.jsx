import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Box, LayoutGrid } from "lucide-react";
import SkillsConstellation3D from "../three/SkillsConstellation3D";
import TiltCard3D from "../three/TiltCard3D";
import { DynamicIcon } from "../ui/IconMap";
import { useTheme } from "../../context/ThemeContext";

export default function SkillsSection({ skillCategories = [], techItems = [] }) {
  const { isDark } = useTheme();
  const [viewMode, setViewMode] = useState("both"); // "3d" | "grid" | "both"
  const [activeGroup, setActiveGroup] = useState("All");

  const groups = useMemo(() => {
    const unique = new Set(techItems.map((t) => t.group).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [techItems]);

  const filteredTech = useMemo(() => {
    if (activeGroup === "All") return techItems;
    return techItems.filter((t) => t.group === activeGroup);
  }, [techItems, activeGroup]);

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute top-1/3 left-0 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-96 h-96 bg-sky-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-xs font-mono-tech uppercase tracking-[0.22em] text-sky-500 dark:text-sky-400 mb-3">
            Technical Arsenal
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Skills &amp; <span className="text-gradient">Technologies</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Explore my interactive 3D tech constellation or inspect categorized engineering proficiencies managed dynamically from MongoDB.
          </p>
        </motion.div>

        {/* Interactive Skill Categories (3D Tilt Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat._id || cat.title}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: idx * 0.08 }}
            >
              <TiltCard3D maxTilt={6} className="h-full">
                <div className="glass-panel rounded-3xl p-6 sm:p-7 h-full">
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: `${cat.accentColor || "#38bdf8"}20`,
                        border: `1px solid ${cat.accentColor || "#38bdf8"}45`,
                      }}
                    >
                      <DynamicIcon
                        name={cat.icon}
                        className="w-6 h-6"
                        style={{ color: cat.accentColor || "#38bdf8" }}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                        {cat.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                        {cat.description}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {(cat.skills || []).map((skill) => (
                      <div key={skill._id || skill.name}>
                        <div className="flex items-center justify-between text-sm mb-1.5">
                          <span className="font-medium text-slate-800 dark:text-slate-200 flex items-center gap-2">
                            {skill.name}
                            {skill.years && (
                              <span className="text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                                ({skill.years})
                              </span>
                            )}
                          </span>
                          <span className="font-mono-tech text-xs text-slate-600 dark:text-slate-400">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200/80 dark:bg-slate-800/90 overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{
                              background: `linear-gradient(90deg, ${
                                skill.color || cat.accentColor || "#38bdf8"
                              }, #818cf8)`,
                              boxShadow: `0 0 12px ${skill.color || "#38bdf8"}66`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard3D>
            </motion.div>
          ))}
        </div>

        {/* Languages & Stack Header + View Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Languages, Frameworks &amp; <span className="text-gradient">Tools</span>
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
              Click any node in the 3D globe or filter by category below.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl glass-panel self-start">
            {[
              { key: "both", label: "3D + Grid", icon: Box },
              { key: "3d", label: "3D Globe", icon: Box },
              { key: "grid", label: "Grid Only", icon: LayoutGrid },
            ].map((mode) => (
              <button
                key={mode.key}
                type="button"
                onClick={() => setViewMode(mode.key)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  viewMode === mode.key
                    ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <mode.icon className="w-3.5 h-3.5" />
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Group Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {groups.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setActiveGroup(grp)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono-tech font-medium transition border ${
                activeGroup === grp
                  ? "bg-sky-500 text-white border-sky-400 shadow-lg shadow-sky-500/25"
                  : "glass-panel text-slate-600 dark:text-slate-300 hover:border-sky-500/40"
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Interactive 3D Tech Sphere */}
        {(viewMode === "3d" || viewMode === "both") && (
          <div className="mb-8">
            <SkillsConstellation3D items={filteredTech} isDark={isDark} />
          </div>
        )}

        {/* Structured Grid View */}
        {(viewMode === "grid" || viewMode === "both") && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredTech.map((item) => (
              <motion.div
                key={item._id || item.name}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-panel rounded-2xl p-3.5 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100 truncate">
                    {item.name}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{
                      backgroundColor: item.color || "#38bdf8",
                      boxShadow: `0 0 8px ${item.color || "#38bdf8"}99`,
                    }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-mono-tech text-slate-500 dark:text-slate-400">
                  <span className="truncate">{item.group}</span>
                  <span>{item.proficiency || 80}%</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
