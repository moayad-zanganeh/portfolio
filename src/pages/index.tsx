"use client";

import { SetStateAction, useState } from "react";
import { AnimatePresence } from "framer-motion";
import MindMapHero from "@/components/MindMapHero";
import SkillsView from "@/components/SkillsView";
import ProjectsView from "@/components/ProjectsView";
import ExperienceView from "@/components/ExperienceView";
import CoursesView from "@/components/CoursesView";
import AboutView from "@/components/AboutView";
export default function Home() {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  return (
    <main className="bg-[#090a0f] min-h-screen text-white overflow-hidden">
      <MindMapHero
        onSelectSection={(id: SetStateAction<string | null>) =>
          setActiveSection(id)
        }
      />

      <AnimatePresence>
        {activeSection === "skills" && (
          <SkillsView onClose={() => setActiveSection(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeSection === "projects" && (
          <ProjectsView onClose={() => setActiveSection(null)} />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {activeSection === "experience" && (
          <ExperienceView onClose={() => setActiveSection(null)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {activeSection === "courses" && (
          <CoursesView onClose={() => setActiveSection(null)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {activeSection === "about" && (
          <AboutView onClose={() => setActiveSection(null)} />
        )}
      </AnimatePresence>
    </main>
  );
}
