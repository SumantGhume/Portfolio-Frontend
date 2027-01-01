import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileDown, Sparkles } from "lucide-react";
import HeroScene3D from "../three/HeroScene3D";
import TiltCard3D from "../three/TiltCard3D";
import { SocialIcon } from "../ui/IconMap";
import { useTheme } from "../../context/ThemeContext";

export default function HeroSection({ profile }) {
  const { isDark } = useTheme();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-cyber-grid"
    >
      {/* Ambient radial lighting */}
      <div className="pointer-events-none absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-sky-500/15 dark:bg-sky-500/18 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 -right-24 w-[480px] h-[480px] rounded-full bg-indigo-500/15 dark:bg-purple-500/20 blur-[120px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:col-span-6 space-y-7 text-center lg:text-left"
          >
            {/* Role & Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full glass-panel border-sky-500/25 mx-auto lg:mx-0">
              {profile.availableForWork && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              )}
              <span className="text-xs font-mono-tech uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {profile.roleBadge}
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-white">
              {profile.headlinePrefix}{" "}
              <span className="text-gradient">{profile.headlineHighlight}</span>
              <br />
              {profile.headlineSuffix}
            </h1>

            {/* Subtitle / Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300/90 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {profile.bio}
            </p>

            {/* Interactive Tech Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {(profile.heroTechPills || []).map((pill) => (
                <span
                  key={pill}
                  className="px-3 py-1 rounded-full text-xs font-mono-tech font-medium bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 justify-center lg:justify-start pt-1">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-sky-500 via-indigo-500 to-purple-500 text-white text-sm font-semibold shadow-xl shadow-indigo-500/30 hover:shadow-sky-500/40 hover:-translate-y-0.5 transition-all"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass-panel text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-sky-500/50 hover:-translate-y-0.5 transition-all"
              >
                Get in Touch
                <ArrowDownRight className="w-4 h-4" />
              </button>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full glass-panel text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-sky-500 transition"
                >
                  <FileDown className="w-4 h-4" />
                  Resume
                </a>
              )}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3 justify-center lg:justify-start pt-2">
              <span className="text-xs font-mono-tech uppercase tracking-widest text-slate-500 dark:text-slate-400 mr-1">
                Connect
              </span>
              {(profile.socials || []).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="p-2.5 rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-500 hover:border-sky-500/40 hover:-translate-y-0.5 transition-all"
                >
                  <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="lg:col-span-6 relative h-[410px] sm:h-[500px] lg:h-[560px]"
          >
            {/* Full Interactive 3D Three.js Object Canvas */}
            <HeroScene3D isDark={isDark} />

            {/* Floating 3D Tilt Profile Badge */}
            <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 max-w-[260px]">
              <TiltCard3D maxTilt={14}>
                <div className="glass-panel rounded-2xl p-3 flex items-center gap-3.5 shadow-2xl border-sky-500/25">
                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 ring-2 ring-sky-400/40">
                    <img
                      src={profile.profileImage || "/images/profile.png"}
                      alt={profile.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-slate-900 dark:text-white truncate">
                      {profile.fullName}
                    </div>
                    <div className="text-[11px] font-mono-tech text-sky-600 dark:text-sky-300 truncate">
                      {profile.location}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                      <Sparkles className="w-3 h-3 text-purple-400" />
                      Move cursor to tilt 3D scene
                    </div>
                  </div>
                </div>
              </TiltCard3D>
            </div>
          </motion.div>
        </div>

        {/* Highlight Stats Strip */}
        {(profile.stats || []).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {profile.stats.map((stat, idx) => (
              <TiltCard3D key={`${stat.label}-${idx}`} maxTilt={8}>
                <div className="glass-panel rounded-2xl p-5 text-center h-full">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-gradient">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              </TiltCard3D>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
