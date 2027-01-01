import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileDown } from "lucide-react";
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
      className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-slate-50 dark:bg-slate-900 bg-cyber-grid"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Role & Availability Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs mx-auto lg:mx-0">
              {profile.availableForWork && (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600 dark:bg-emerald-500" />
                </span>
              )}
              <span className="text-xs font-medium tracking-wide text-slate-700 dark:text-slate-300">
                {profile.roleBadge}
              </span>
            </div>

            {/* Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-slate-900 dark:text-white">
              {profile.headlinePrefix}{" "}
              <span className="text-gradient">{profile.headlineHighlight}</span>
              <br />
              {profile.headlineSuffix}
            </h1>

            {/* Subtitle / Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {profile.bio}
            </p>

            {/* Clean Tech Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {(profile.heroTechPills || []).map((pill) => (
                <span
                  key={pill}
                  className="px-3 py-1 rounded-md text-xs font-mono-tech font-medium bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                >
                  {pill}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start pt-1">
              <button
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 text-white text-sm font-semibold shadow-sm transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-800 dark:text-slate-100 hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                Get in Touch
                <ArrowDownRight className="w-4 h-4" />
              </button>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition"
                >
                  <FileDown className="w-4 h-4" />
                  Resume
                </a>
              )}
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2.5 justify-center lg:justify-start pt-1">
              <span className="text-xs font-mono-tech uppercase tracking-wider text-slate-400 mr-1">
                Connect
              </span>
              {(profile.socials || []).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="p-2.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 transition-colors"
                >
                  <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Interactive 3D Developer Workstation Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
            className="lg:col-span-6 relative h-[390px] sm:h-[470px] lg:h-[520px]"
          >
            <HeroScene3D isDark={isDark} />

            {/* Clean Profile Card */}
            <div className="absolute bottom-2 left-2 sm:bottom-4 sm:left-4 z-20 max-w-[260px]">
              <TiltCard3D maxTilt={6} glare={false}>
                <div className="glass-panel rounded-xl p-3 flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0 border border-slate-200 dark:border-slate-600">
                    <img
                      src={profile.profileImage || "/images/profile.png"}
                      alt={profile.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="font-display font-semibold text-sm text-slate-900 dark:text-white truncate">
                      {profile.fullName}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {profile.location}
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
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {profile.stats.map((stat, idx) => (
              <div
                key={`${stat.label}-${idx}`}
                className="glass-panel rounded-xl p-5 text-center"
              >
                <div className="font-display text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
