import { useEffect, useState } from "react";
import api from "../api/client";
import { FALLBACK_PORTFOLIO } from "../data/fallbackData";
import Navbar from "../components/portfolio/Navbar";
import HeroSection from "../components/portfolio/HeroSection";
import SkillsSection from "../components/portfolio/SkillsSection";
import ProjectsSection from "../components/portfolio/ProjectsSection";
import AboutSection from "../components/portfolio/AboutSection";
import ContactSection from "../components/portfolio/ContactSection";
import Footer from "../components/portfolio/Footer";

export default function HomePage() {
  const [data, setData] = useState(FALLBACK_PORTFOLIO);
  const [isLiveDb, setIsLiveDb] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadPortfolio() {
      try {
        const res = await api.get("/portfolio");
        const payload = res.data?.data;
        if (!active || !payload) return;

        const hasAnyData =
          payload.profile ||
          payload.projects?.length > 0 ||
          payload.skillCategories?.length > 0 ||
          payload.techItems?.length > 0 ||
          payload.experiences?.length > 0;

        if (hasAnyData) {
          setData({
            profile: payload.profile || FALLBACK_PORTFOLIO.profile,
            projects:
              payload.projects?.length > 0 ? payload.projects : FALLBACK_PORTFOLIO.projects,
            skillCategories:
              payload.skillCategories?.length > 0
                ? payload.skillCategories
                : FALLBACK_PORTFOLIO.skillCategories,
            techItems:
              payload.techItems?.length > 0 ? payload.techItems : FALLBACK_PORTFOLIO.techItems,
            experiences:
              payload.experiences?.length > 0
                ? payload.experiences
                : FALLBACK_PORTFOLIO.experiences,
          });
          setIsLiveDb(true);
        }
      } catch {
        setIsLiveDb(false);
      }
    }
    loadPortfolio();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fffbf7] dark:bg-[#0b1120] text-stone-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar brandName={data.profile.brandName} />
      <main>
        <HeroSection profile={data.profile} />
        <SkillsSection
          skillCategories={data.skillCategories}
          techItems={data.techItems}
        />
        <ProjectsSection projects={data.projects} />
        <AboutSection profile={data.profile} experiences={data.experiences} />
        <ContactSection profile={data.profile} />
      </main>
      <Footer profile={data.profile} />

      <div
        title={
          isLiveDb
            ? "Connected to live MongoDB portfolio API"
            : "Displaying local preview data"
        }
        className="fixed bottom-4 left-4 z-30 hidden sm:flex items-center gap-2 px-3 py-1 rounded-full theme-card text-[11px] font-mono-tech text-stone-600 dark:text-slate-300"
      >
        <span
          className={`w-2 h-2 rounded-full ${
            isLiveDb ? "bg-orange-500 dark:bg-slate-200" : "bg-amber-500"
          }`}
        />
        {isLiveDb ? "Live DB" : "Preview Mode"}
      </div>
    </div>
  );
}
