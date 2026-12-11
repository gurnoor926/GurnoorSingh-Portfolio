import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProjectsSection from "./components/ProjectsSection";
import ExperienceSection from "./components/ExperienceSection";
import SkillsAboutSection from "./components/SkillsAboutSection";
import ContactSection from "./components/ContactSection";
import { profile } from "./data";

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-indigo-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <ProjectsSection />
        <ExperienceSection />
        <SkillsAboutSection />
        <ContactSection />
      </main>
      <footer className="border-t border-slate-200/80 dark:border-slate-800/80">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-8 dark:text-slate-400">
          <p>
            {profile.name} &bull; {profile.location}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href="#"
              className="transition-colors hover:text-slate-900 dark:hover:text-white"
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
