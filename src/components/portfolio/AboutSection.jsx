import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import TiltCard3D from "../three/TiltCard3D";
import { DynamicIcon } from "../ui/IconMap";

export default function AboutSection({ profile, experiences = [] }) {
  const [filter, setFilter] = useState("All");

  const types = useMemo(() => {
    const unique = new Set(experiences.map((e) => e.type).filter(Boolean));
    return ["All", ...Array.from(unique)];
  }, [experiences]);

  const filtered = useMemo(() => {
    if (filter === "All") return experiences;
    return experiences.filter((e) => e.type === filter);
  }, [experiences, filter]);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="pointer-events-none absolute top-32 left-10 w-80 h-80 bg-sky-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-mono-tech uppercase tracking-[0.22em] text-sky-500 dark:text-sky-400 mb-3">
            Journey &amp; Philosophy
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            {profile.aboutSubtitle}
          </p>
        </motion.div>

        {/* Passions Row */}
        {(profile.passions || []).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {profile.passions.map((passion, idx) => (
              <motion.div
                key={passion.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <TiltCard3D maxTilt={9} className="h-full">
                  <div className="glass-panel rounded-3xl p-6 h-full">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-500/30 flex items-center justify-center mb-4">
                      <DynamicIcon name={passion.icon} className="w-6 h-6 text-sky-500 dark:text-sky-400" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white mb-2">
                      {passion.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {passion.description}
                    </p>
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setFilter(t)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition border ${
                filter === t
                  ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white border-transparent shadow-lg shadow-indigo-500/25"
                  : "glass-panel text-slate-700 dark:text-slate-300 hover:border-sky-500/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-gradient-to-b from-sky-500/60 via-indigo-500/50 to-purple-500/20" />

          <div className="space-y-7">
            {filtered.map((item, idx) => (
              <motion.div
                key={item._id || item.title}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: idx * 0.06 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Node Dot */}
                <span
                  className="absolute left-[9px] sm:left-[17px] top-6 w-3.5 h-3.5 rounded-full ring-4 ring-slate-50 dark:ring-[#050816]"
                  style={{
                    backgroundColor: item.color || "#38bdf8",
                    boxShadow: `0 0 14px ${item.color || "#38bdf8"}`,
                  }}
                />

                <TiltCard3D maxTilt={4}>
                  <div className="glass-panel rounded-3xl p-6 sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-semibold uppercase"
                          style={{
                            color: item.color || "#38bdf8",
                            backgroundColor: `${item.color || "#38bdf8"}1f`,
                            border: `1px solid ${item.color || "#38bdf8"}40`,
                          }}
                        >
                          {item.type}
                        </span>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-slate-200/80 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                        {item.year}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-sky-600 dark:text-sky-400 mt-1 mb-3">
                      <span>{item.organization}</span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 font-normal">
                          <MapPin className="w-3.5 h-3.5" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>

                    {(item.highlights || []).length > 0 && (
                      <ul className="mt-4 space-y-1.5">
                        {item.highlights.map((h, i) => (
                          <li
                            key={i}
                            className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2.5"
                          >
                            <span
                              className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                              style={{ backgroundColor: item.color || "#38bdf8" }}
                            />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Signature & CTA */}
        <div className="mt-16 text-center space-y-6">
          {profile.signatureImage && (
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-widest text-slate-500 mb-3">
                Crafted with precision by
              </p>
              <img
                src={profile.signatureImage}
                alt={`${profile.fullName} signature`}
                className="h-12 mx-auto object-contain opacity-90 dark:invert dark:brightness-125"
              />
              <p className="font-display font-semibold text-base text-slate-900 dark:text-white mt-2">
                {profile.fullName}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-sky-500 to-indigo-500 text-white text-sm font-semibold shadow-xl shadow-indigo-500/25 hover:-translate-y-0.5 transition-all"
          >
            Let&apos;s Work Together
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
