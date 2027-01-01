import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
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
    <section
      id="about"
      className="py-24 bg-white dark:bg-slate-950/50 border-t border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-xs font-mono-tech uppercase tracking-[0.2em] text-blue-700 dark:text-blue-400 mb-3">
            Background
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-3">
            About Me &amp; Experience
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base">
            {profile.aboutSubtitle}
          </p>
        </motion.div>

        {/* Passions */}
        {(profile.passions || []).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {profile.passions.map((passion) => (
              <div key={passion.title} className="glass-panel rounded-2xl p-6">
                <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 flex items-center justify-center mb-4">
                  <DynamicIcon
                    name={passion.icon}
                    className="w-5 h-5 text-blue-700 dark:text-blue-400"
                  />
                </div>
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white mb-1.5">
                  {passion.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {passion.description}
                </p>
              </div>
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
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition border ${
                filter === t
                  ? "bg-slate-900 dark:bg-blue-600 text-white border-slate-900 dark:border-blue-600"
                  : "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Clean Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700" />

          <div className="space-y-6">
            {filtered.map((item) => (
              <motion.div
                key={item._id || item.title}
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                className="relative pl-12 sm:pl-16"
              >
                <span className="absolute left-[10px] sm:left-[18px] top-7 w-3 h-3 rounded-full bg-blue-600 dark:bg-blue-400 ring-4 ring-white dark:ring-slate-900" />

                <div className="glass-panel rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-md text-[11px] font-mono-tech font-semibold uppercase bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border border-blue-200/80 dark:border-blue-800">
                        {item.type}
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono-tech text-slate-500 dark:text-slate-400">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-medium text-blue-700 dark:text-blue-400 mt-0.5 mb-3">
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
                    <ul className="mt-3.5 space-y-1.5">
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-sm text-slate-600 dark:text-slate-400 flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-slate-400 dark:bg-slate-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Signature & CTA */}
        <div className="mt-16 text-center space-y-6">
          {profile.signatureImage && (
            <div>
              <p className="text-xs font-mono-tech uppercase tracking-widest text-slate-400 mb-3">
                Signed by
              </p>
              <img
                src={profile.signatureImage}
                alt={`${profile.fullName} signature`}
                className="h-11 mx-auto object-contain opacity-85 dark:invert"
              />
              <p className="font-display font-semibold text-sm text-slate-900 dark:text-white mt-2">
                {profile.fullName}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold transition-colors"
          >
            Let&apos;s Work Together
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
