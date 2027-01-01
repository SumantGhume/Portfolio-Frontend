import { Link } from "react-router-dom";
import { ArrowUp, Code2, Lock } from "lucide-react";
import { SocialIcon } from "../ui/IconMap";

export default function Footer({ profile }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative border-t border-slate-200/80 dark:border-slate-800/80 py-14 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-2 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-indigo-500 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg text-slate-900 dark:text-white">
              {profile.fullName}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {profile.fullName}. Built with React, Three.js, Express &amp; MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {(profile.socials || []).map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.name}
              className="p-2.5 rounded-xl glass-panel text-slate-600 dark:text-slate-300 hover:text-sky-500 transition"
            >
              <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl glass-panel text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-sky-500 transition"
          >
            <Lock className="w-3.5 h-3.5" />
            Admin CMS
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl glass-panel text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-500/50 transition"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
