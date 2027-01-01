import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Box, LayoutGrid } from "lucide-react";
import SkillsConstellation3D from "../three/SkillsConstellation3D";
import TiltCard3D from "../three/TiltCard3D";
import { DynamicIcon } from "../ui/IconMap";
import { useTheme } from "../../context/ThemeContext";

const CATEGORY_THEMES = [
  {
    iconBg: "bg-orange-50 dark:bg-orange-500/15 border-orange-200 dark:border-orange-400/30",
    iconColor: "text-orange-600 dark:text-orange-300",
    bar: "linear-gradient(90deg, #f97316, #fbbf24)",
  },
  {
    iconBg: "bg-teal-50 dark:bg-teal-500/15 border-teal-200 dark:border-teal-400/30",
    iconColor: "text-teal-600 dark:text-teal-300",
    bar: "linear-gradient(90deg, #0d9488, #38bdf8)",
  },
  {
    iconBg: "bg-blue-50 dark:bg-indigo-500/15 border-blue-200 dark:border-indigo-400/30",
    iconColor: "text-blue-600 dark:text-indigo-300",
    bar: "linear-gradient(90deg, #2563eb, #818cf8)",
  },
  {
    iconBg: "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-200 dark:border-emerald-400/30",
    iconColor: "text-emerald-600 dark:text-emerald-300",
    bar: "linear-gradient(90deg, #10b981, #2dd4bf)",
  },
];

const GROUP_DOT = {
  Language: "#f97316",
  Frontend: "#0ea5e9",
  Backend: "#10b981",
  Database: "#14b8a6",
  "AI & LLM": "#8b5cf6",
  "Cloud & DevOps": "#f59e0b",
  "API & Integration": "#3b82f6",
  Tool: "#ec4899",
};

export default function SkillsSection({ skillCategories = [], techItems = [] }) {
  const { isDark } = useTheme();
  const [viewMode, setViewMode] = useState("both");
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
    <section
      id="skills"
      className="py-24 bg-white dark:bg-[#0f172a] border-t border-stone-200/80 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute top-24 left-0 w-80 h-80 rounded-full bg-teal-200/25 dark:bg-indigo-500/10 blur-[110px]" />
      <div className="pointer-events-none absolute bottom-10 right-0 w-80 h-80 rounded-full bg-orange-200/25 dark:bg-sky-500/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] badge-accent mb-3">
            Technical Arsenal
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-slate-100 mb-3">
            Skills &amp; <span className="text-accent">Technologies</span>
          </h2>
          <p className="text-stone-600 dark:text-slate-400 text-base">
            Interactive 3D tech sphere and multi-domain engineering proficiencies managed dynamically from MongoDB.
          </p>
        </motion.div>

        {/* Skill Category Cards with distinct harmonious colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {skillCategories.map((cat, idx) => {
            const palette = CATEGORY_THEMES[idx % CATEGORY_THEMES.length];
            return (
              <motion.div
                key={cat._id || cat.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ delay: idx * 0.07 }}
              >
                <TiltCard3D maxTilt={5} className="h-full">
                  <div className="theme-card rounded-2xl p-6 sm:p-7 h-full">
                    <div className="flex items-start gap-4 mb-5">
                      <div
                        className={`w-12 h-12 rounded-xl border flex items-center justify-center shrink-0 ${palette.iconBg}`}
                      >
                        <DynamicIcon name={cat.icon} className={`w-5 h-5 ${palette.iconColor}`} />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                          {cat.title}
                        </h3>
                        <p className="text-sm text-stone-500 dark:text-slate-400 mt-0.5">
                          {cat.description}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {(cat.skills || []).map((skill) => (
                        <div key={skill._id || skill.name}>
                          <div className="flex items-center justify-between text-sm mb-1.5">
                            <span className="font-semibold text-stone-800 dark:text-slate-200">
                              {skill.name}
                              {skill.years && (
                                <span className="ml-1.5 text-xs text-stone-400 dark:text-slate-500 font-normal">
                                  ({skill.years})
                                </span>
                              )}
                            </span>
                            <span className="font-mono-tech text-xs font-semibold text-stone-600 dark:text-slate-300">
                              {skill.level}%
                            </span>
                          </div>
                          <div className="h-2.5 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, amount: "some" }}
                              transition={{ duration: 0.9, ease: "easeOut" }}
                              className="h-full rounded-full"
                              style={{ background: palette.bar }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </TiltCard3D>
              </motion.div>
            );
          })}
        </div>

        {/* Languages & Stack Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-white">
              Languages, Frameworks &amp; <span className="text-accent">Tools</span>
            </h3>
            <p className="text-sm text-stone-500 dark:text-slate-400 mt-1">
              Drag to spin the colorful 3D tech sphere or filter by stack group.
            </p>
          </div>
          <div className="inline-flex p-1 rounded-xl bg-stone-100 dark:bg-slate-800 border border-stone-200 dark:border-slate-700 self-start">
            {[
              { key: "both", label: "3D + Grid", icon: Box },
              { key: "3d", label: "3D Sphere", icon: Box },
              { key: "grid", label: "Grid Only", icon: LayoutGrid },
            ].map((mode) => (
              <button
                key={mode.key}
                type="button"
                onClick={() => setViewMode(mode.key)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  viewMode === mode.key
                    ? "bg-white dark:bg-indigo-500 text-stone-900 dark:text-white shadow-sm"
                    : "text-stone-600 dark:text-slate-300 hover:text-stone-900 dark:hover:text-white"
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
          {groups.map((grp) => {
            const dot = GROUP_DOT[grp] || "#0d9488";
            return (
              <button
                key={grp}
                type="button"
                onClick={() => setActiveGroup(grp)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition border ${
                  activeGroup === grp
                    ? "bg-stone-900 dark:bg-gradient-to-r dark:from-sky-500 dark:to-indigo-500 text-white border-transparent shadow-sm"
                    : "bg-white dark:bg-slate-800 text-stone-600 dark:text-slate-300 border-stone-200 dark:border-slate-700 hover:border-teal-400"
                }`}
              >
                {grp !== "All" && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: dot }}
                  />
                )}
                {grp}
              </button>
            );
          })}
        </div>

        {(viewMode === "3d" || viewMode === "both") && (
          <div className="mb-8">
            <SkillsConstellation3D items={filteredTech} isDark={isDark} />
          </div>
        )}

        {(viewMode === "grid" || viewMode === "both") && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {filteredTech.map((item) => {
              const hue = GROUP_DOT[item.group] || item.color || "#0ea5e9";
              return (
                <motion.div
                  key={item._id || item.name}
                  whileHover={{ y: -3, scale: 1.03 }}
                  className="theme-card rounded-xl p-3.5 flex flex-col gap-1.5 cursor-default"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-stone-900 dark:text-slate-100 truncate">
                      {item.name}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: hue, boxShadow: `0 0 8px ${hue}70` }}
                    />
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-mono-tech text-stone-500 dark:text-slate-400">
                    <span className="truncate">{item.group}</span>
                    <span>{item.proficiency || 80}%</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
