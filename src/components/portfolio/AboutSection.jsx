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
    <section
      id="about"
      className="py-24 bg-white dark:bg-[#0f172a] border-t border-orange-100 dark:border-slate-800/80 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute bottom-16 right-0 w-96 h-96 rounded-full bg-orange-200/25 dark:bg-slate-200/6 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-mono-tech uppercase tracking-[0.18em] badge-accent mb-3">
            Journey &amp; Vision
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-stone-900 dark:text-slate-100 mb-3">
            About <span className="text-accent">Me</span>
          </h2>
          <p className="text-stone-600 dark:text-slate-400 text-base">
            {profile.aboutSubtitle}
          </p>
        </motion.div>

        {/* Passions */}
        {(profile.passions || []).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {profile.passions.map((passion) => (
              <TiltCard3D key={passion.title} maxTilt={7} className="h-full">
                <div className="theme-card rounded-2xl p-6 h-full">
                  <div className="w-11 h-11 rounded-xl bg-orange-50 dark:bg-slate-800 border border-orange-200 dark:border-slate-600/60 flex items-center justify-center mb-4">
                    <DynamicIcon
                      name={passion.icon}
                      className="w-5 h-5 text-orange-600 dark:text-slate-100"
                    />
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white mb-2">
                    {passion.title}
                  </h3>
                  <p className="text-sm text-stone-600 dark:text-slate-400 leading-relaxed">
                    {passion.description}
                  </p>
                </div>
              </TiltCard3D>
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
                  ? "bg-gradient-to-r from-orange-600 to-orange-500 dark:from-slate-100 dark:to-slate-300 text-white dark:text-slate-900 border-transparent shadow-sm"
                  : "bg-white dark:bg-slate-800 text-stone-600 dark:text-slate-300 border-orange-200 dark:border-slate-700 hover:border-orange-400"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Vertical Timeline */}
        <div className="max-w-4xl mx-auto relative">
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-0.5 bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100 dark:from-slate-200 dark:via-slate-500 dark:to-slate-800" />

          <div className="space-y-6">
            {filtered.map((item) => (
              <motion.div
                key={item._id || item.title}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                className="relative pl-12 sm:pl-16"
              >
                <span className="absolute left-[9px] sm:left-[17px] top-7 w-3.5 h-3.5 rounded-full bg-orange-500 dark:bg-slate-200 ring-4 ring-white dark:ring-[#0f172a] shadow-sm" />

                <div className="theme-card rounded-2xl p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono-tech font-semibold uppercase badge-accent">
                        {item.type}
                      </span>
                      {item.badge && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-stone-100 dark:bg-slate-800 text-stone-700 dark:text-slate-300">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-mono-tech font-semibold text-orange-600 dark:text-slate-300">
                      {item.year}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-stone-900 dark:text-white">
                    {item.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold text-orange-600 dark:text-slate-300 mt-0.5 mb-3">
                    <span>{item.organization}</span>
                    {item.location && (
                      <span className="inline-flex items-center gap-1 text-xs text-stone-500 dark:text-slate-400 font-normal">
                        <MapPin className="w-3.5 h-3.5" />
                        {item.location}
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-stone-600 dark:text-slate-300 leading-relaxed">
                    {item.description}
                  </p>

                  {(item.highlights || []).length > 0 && (
                    <ul className="mt-3.5 space-y-1.5">
                      {item.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="text-sm text-stone-600 dark:text-slate-400 flex items-start gap-2.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full mt-2 shrink-0 bg-orange-500 dark:bg-slate-300" />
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
              <p className="text-xs font-mono-tech uppercase tracking-widest text-stone-400 mb-3">
                Crafted with passion by
              </p>
              <img
                src={profile.signatureImage}
                alt={`${profile.fullName} signature`}
                className="h-11 mx-auto object-contain opacity-90 dark:invert"
              />
              <p className="font-display font-bold text-base text-stone-900 dark:text-white mt-2">
                {profile.fullName}
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={scrollToContact}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full btn-primary text-sm font-bold"
          >
            Let&apos;s Work Together
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
