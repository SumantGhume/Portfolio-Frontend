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
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-[#fffbf7] dark:bg-[#0b1120] bg-theme-grid"
    >
      {/* Warm sunlit glow (light) / soft moonlight halo (dark) */}
      <div className="pointer-events-none absolute -top-28 -right-24 w-[520px] h-[520px] rounded-full bg-orange-300/35 dark:bg-slate-200/10 blur-[110px] animate-pulse-soft" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-amber-200/35 dark:bg-sky-200/8 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Role Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full badge-accent mx-auto lg:mx-0 shadow-xs">
              {profile.availableForWork && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 dark:bg-slate-200 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-600 dark:bg-slate-100" />
                </span>
              )}
              <span className="text-xs font-semibold tracking-wide">
                {profile.roleBadge}
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.7rem] font-extrabold tracking-tight leading-[1.08] text-stone-900 dark:text-slate-100">
              {profile.headlinePrefix}{" "}
              <span className="text-accent">{profile.headlineHighlight}</span>
              <br />
              {profile.headlineSuffix}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-stone-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {profile.bio}
            </p>

            {/* Tech Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {(profile.heroTechPills || []).map((pill) => (
                <motion.span
                  key={pill}
                  whileHover={{ y: -2, scale: 1.04 }}
                  className="px-3 py-1 rounded-full text-xs font-mono-tech font-medium bg-white dark:bg-slate-800/90 text-stone-700 dark:text-slate-200 border border-orange-200 dark:border-slate-600/70 shadow-xs cursor-default"
                >
                  {pill}
                </motion.span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 justify-center lg:justify-start pt-1">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-primary text-sm font-bold"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-secondary text-sm font-semibold"
              >
                Get in Touch
                <ArrowDownRight className="w-4 h-4" />
              </button>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-orange-600 dark:text-slate-200 hover:underline transition"
                >
                  <FileDown className="w-4 h-4" />
                  Resume
                </a>
              )}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2.5 justify-center lg:justify-start pt-1">
              <span className="text-xs font-mono-tech uppercase tracking-wider text-stone-400 dark:text-slate-400 mr-1">
                Connect
              </span>
              {(profile.socials || []).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="p-2.5 rounded-xl theme-card text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-white hover:-translate-y-0.5 transition-all"
                >
                  <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 relative h-[395px] sm:h-[475px] lg:h-[530px]"
          >
            <HeroScene3D isDark={isDark} />

            {/* Floating Profile Card */}
            <div className="absolute bottom-2 left-2 sm:bottom-5 sm:left-5 z-20 max-w-[270px]">
              <TiltCard3D maxTilt={8}>
                <div className="theme-card rounded-2xl p-3 flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 ring-2 ring-orange-400/60 dark:ring-slate-300/60">
                    <img
                      src={profile.profileImage || "/images/profile.png"}
                      alt={profile.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-bold text-sm text-stone-900 dark:text-white truncate">
                      {profile.fullName}
                    </div>
                    <div className="text-xs text-orange-600 dark:text-slate-300 font-medium truncate">
                      {profile.location}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-stone-500 dark:text-slate-400 mt-0.5">
                      <Sparkles className="w-3 h-3 text-orange-500 dark:text-slate-200" />
                      Move cursor to interact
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
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {profile.stats.map((stat, idx) => (
              <TiltCard3D key={`${stat.label}-${idx}`} maxTilt={6}>
                <div className="theme-card rounded-2xl p-5 text-center h-full">
                  <div className="font-display text-2xl sm:text-3xl font-extrabold text-accent">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 font-medium mt-1">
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
