import { Link } from "react-router-dom";
import { ArrowUp, Code2, Lock } from "lucide-react";
import { SocialIcon } from "../ui/IconMap";

export default function Footer({ profile }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="bg-white dark:bg-[#080d19] border-t border-orange-100 dark:border-slate-800 py-12 px-5 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-1.5 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-orange-600 dark:from-slate-100 dark:to-slate-300 flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white dark:text-slate-900" />
            </div>
            <span className="font-display font-bold text-base text-stone-900 dark:text-white">
              {profile.fullName}
            </span>
          </div>
          <p className="text-xs text-stone-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {profile.fullName}. Built with React, Three.js, Express &amp; MongoDB.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {(profile.socials || []).map((social) => (
            <a
              key={social.name}
              href={social.url}
              target={social.url.startsWith("http") ? "_blank" : undefined}
              rel={social.url.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.name}
              className="p-2.5 rounded-xl border border-orange-200 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-white hover:border-orange-400 dark:hover:border-slate-400 transition"
            >
              <SocialIcon name={social.icon || social.name} className="w-4 h-4" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-orange-200 dark:border-slate-700 text-xs font-semibold text-stone-600 dark:text-slate-300 hover:text-orange-600 dark:hover:text-white transition"
          >
            <Lock className="w-3.5 h-3.5" />
            Admin CMS
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl btn-primary text-xs font-bold"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
