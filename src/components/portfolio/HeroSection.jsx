import { motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, FileDown, Move3d } from "lucide-react";
import HeroScene3D from "../three/HeroScene3D";
import TiltCard3D from "../three/TiltCard3D";
import { SocialIcon } from "../ui/IconMap";
import { useTheme } from "../../context/ThemeContext";

const PILL_STYLES = [
  "bg-orange-50 text-orange-700 border-orange-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/30",
  "bg-teal-50 text-teal-700 border-teal-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-400/30",
  "bg-blue-50 text-blue-700 border-blue-200 dark:bg-indigo-500/15 dark:text-indigo-300 dark:border-indigo-400/30",
  "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/30",
  "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/30",
  "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-400/30",
];

const STAT_COLORS = [
  "text-orange-600 dark:text-sky-400",
  "text-teal-600 dark:text-emerald-400",
  "text-blue-600 dark:text-indigo-400",
  "text-amber-600 dark:text-amber-300",
];

export default function HeroSection({ profile }) {
  const { isDark } = useTheme();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-22 pb-10 overflow-hidden bg-[#fafaf9] dark:bg-[#0b1222] bg-theme-grid"
    >
      {/* Colorful animated ambient background blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-orange-300/25 dark:bg-indigo-500/16 blur-[110px] animate-drift" />
      <div className="pointer-events-none absolute top-1/4 -right-24 w-[460px] h-[460px] rounded-full bg-teal-300/25 dark:bg-sky-400/14 blur-[120px] animate-drift" style={{ animationDelay: "3s" }} />
      <div className="pointer-events-none absolute bottom-0 left-1/3 w-[360px] h-[360px] rounded-full bg-amber-200/30 dark:bg-emerald-500/10 blur-[110px]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-5 space-y-6 text-center lg:text-left"
          >
            {/* Role Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full badge-accent mx-auto lg:mx-0 shadow-xs"
            >
              {profile.availableForWork && (
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
              )}
              <span className="text-xs font-semibold tracking-wide">
                {profile.roleBadge}
              </span>
            </motion.div>

            {/* Hero Headline */}
            <h1 className="font-display text-4xl sm:text-5xl xl:text-[3.75rem] font-extrabold tracking-tight leading-[1.06] text-stone-900 dark:text-slate-100">
              {profile.headlinePrefix}{" "}
              <span className="text-accent">{profile.headlineHighlight}</span>
              <br />
              {profile.headlineSuffix}
            </h1>

            {/* Bio */}
            <p className="text-base text-stone-600 dark:text-slate-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {profile.bio}
            </p>

            {/* Colorful Tech Pills */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {(profile.heroTechPills || []).map((pill, idx) => (
                <motion.span
                  key={pill}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + idx * 0.05 }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className={`px-3 py-1 rounded-full text-xs font-mono-tech font-semibold border shadow-xs cursor-default ${
                    PILL_STYLES[idx % PILL_STYLES.length]
                  }`}
                >
                  {pill}
                </motion.span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 justify-center lg:justify-start pt-1">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => scrollTo("projects")}
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-primary text-sm font-bold"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                type="button"
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full btn-secondary text-sm font-semibold"
              >
                Get in Touch
                <ArrowDownRight className="w-4 h-4" />
              </motion.button>

              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-semibold text-teal-700 dark:text-sky-300 hover:underline transition"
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
                <motion.a
                  key={social.name}
                  whileHover={{ y: -3, scale: 1.08 }}
                  href={social.url}
                  target={social.url.startsWith("http") ? "_blank" : undefined}
                  rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.name}
                  className="p-2.5 rounded-xl theme-card text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-sky-300 transition-colors"
                >
                  <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right Unobstructed 3D Workstation Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: "easeOut", delay: 0.12 }}
            className="lg:col-span-7 flex flex-col gap-3"
          >
            {/* Spacious 3D Canvas — larger, bold hero workstation with clean margins */}
            <div className="w-full h-[400px] sm:h-[470px] lg:h-[520px] relative">
              <HeroScene3D isDark={isDark} />
            </div>

            {/* Clean Profile Bar positioned BELOW the 3D scene */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-2 sm:px-4">
              <TiltCard3D maxTilt={5}>
                <div className="theme-card rounded-2xl px-3.5 py-2.5 flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl overflow-hidden shrink-0 ring-2 ring-teal-400/60 dark:ring-sky-400/60">
                    <img
                      src={profile.profileImage || "/images/profile.png"}
                      alt={profile.fullName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-sm text-stone-900 dark:text-white leading-tight">
                      {profile.fullName}
                    </div>
                    <div className="text-xs text-teal-700 dark:text-sky-300 font-medium">
                      {profile.location}
                    </div>
                  </div>
                </div>
              </TiltCard3D>

              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full theme-card text-xs font-mono-tech text-stone-500 dark:text-slate-300">
                <Move3d className="w-3.5 h-3.5 text-orange-500 dark:text-sky-400" />
                Drag to rotate 3D workstation
              </span>
            </div>
          </motion.div>
        </div>

        {/* Highlight Stats Strip — visible inside first fold */}
        {(profile.stats || []).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-7 grid grid-cols-2 md:grid-cols-4 gap-4"
          >
            {profile.stats.map((stat, idx) => (
              <TiltCard3D key={`${stat.label}-${idx}`} maxTilt={7}>
                <motion.div
                  whileHover={{ y: -3 }}
                  className="theme-card rounded-2xl p-5 text-center h-full"
                >
                  <div className={`font-display text-2xl sm:text-3xl font-extrabold ${STAT_COLORS[idx % STAT_COLORS.length]}`}>
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 font-medium mt-1">
                    {stat.label}
                  </div>
                </motion.div>
              </TiltCard3D>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}
