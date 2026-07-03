import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import Section from "./Section";
import { FiArrowUpRight } from "react-icons/fi";

// تعریف ساختار تایپ‌اسکریپت برای پروژه‌ها
interface Project {
  title: string;
  link: string;
  description: React.ReactNode;
}

const newProjects: Project[] = [
  {
    title: "familapro.com",
    link: "https://familapro.com",
    description: (
      <div
        className="space-y-4 text-left font-sans antialiased text-sm md:text-base"
        dir="ltr"
      >
        <p className="text-gray-700 leading-relaxed">
          <strong className="text-indigo-600 block text-base mb-1">
            Project Overview:
          </strong>
          A dynamic web application tailored for architects to showcase their
          portfolios, share design concepts, and seamlessly connect with
          potential clients and industry peers. It features a robust, dedicated
          dashboard allowing professionals to manage, upload, and update their
          projects and profile details efficiently.
        </p>
        <p className="text-gray-700">
          <strong className="text-indigo-600 block text-base mb-1">
            Key Features:
          </strong>
          Full responsiveness (Mobile-first design), interactive professional
          dashboards, and real-time project management tools.
        </p>
        <div className="text-gray-700 border-t border-gray-100 pt-3 mt-3">
          <strong className="text-indigo-600 block text-base mb-2">
            Tech Stack & Architecture:
          </strong>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <span className="font-semibold text-gray-800">Current:</span>{" "}
              Built with Next.js (Pages Router) and styled using structured
              SCSS.
            </li>
            <li>
              <span className="font-semibold text-gray-800">
                Migration & Roadmap (In Progress):
              </span>{" "}
              Currently undergoing a major architectural upgrade, migrating to
              Next.js (App Router) for optimized server-side rendering (RSC) and
              refactoring the design system entirely with Tailwind CSS to
              improve performance, maintainability, and scalability. Continuous
              updates and feature enhancements are regularly deployed.
            </li>
          </ul>
        </div>
      </div>
    ),
  },
  {
    title: "gsafe.ir",
    link: "https://gsafe.ir",
    description: (
      <div
        className="space-y-4 text-left font-sans antialiased text-sm md:text-base"
        dir="ltr"
      >
        <p className="text-gray-700 leading-relaxed">
          <strong className="text-indigo-600 block text-base mb-1">
            Project Overview:
          </strong>
          An enterprise-grade B2B web application designed to deliver secure
          services and digital infrastructure for banking and financial
          institutions.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong className="text-indigo-600 block text-base mb-1">
            Key Contributions & Refactoring:
          </strong>
          Refactored and modernized legacy frontend UI components using{" "}
          <span className="font-semibold text-gray-800">Tailwind CSS</span>,
          systematically replacing unstyled tables with fluid, modern layouts.
          Engineered essential user flows, including the Authentication System
          (Sign In / Sign Up), Main Header, and Account Security Settings
          (Password Modification).
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong className="text-indigo-600 block text-base mb-1">
            AI-Powered Chatbot Integration:
          </strong>
          Developed and integrated an autonomous, real-time AI Chatbot powered
          by <span className="font-semibold text-gray-800">WebSockets</span>.
          This conversational agent is deeply trained on enterprise context,
          allowing it to accurately resolve customer inquiries regarding company
          services independently, completely removing the need for manual
          support.
        </p>
        <div className="text-gray-700 border-t border-gray-100 pt-3 mt-3">
          <strong className="text-indigo-600 block text-base mb-1">
            Tech Stack:
          </strong>
          <p>
            Built on{" "}
            <span className="font-semibold text-gray-800">
              Next.js (Pages Router)
            </span>{" "}
            and styled exclusively with{" "}
            <span className="font-semibold text-gray-800">Tailwind CSS</span>.
          </p>
        </div>
      </div>
    ),
  },
];

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project>(
    newProjects[0],
  );
  const detailsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (selectedProject && detailsRef.current) {
      gsap.fromTo(
        detailsRef.current,
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" },
      );
    }
  }, []);

  // اضافه شدن تایپ واقغی به پارامتر ورودی برای حل ارور تداخل کامپایل نکست
  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);

    gsap.fromTo(
      detailsRef.current,
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" },
    );
  };

  return (
    <Section>
      <h2 className="text-4xl text-gray-600 font-bold mb-10">Projects</h2>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
        {/* ستون لیست پروژه‌ها */}
        <div className="space-y-4 lg:col-span-5 w-full">
          {newProjects.map((project) => {
            const isActive = selectedProject?.title === project.title;

            return (
              <div
                key={project.title}
                onClick={() => handleProjectClick(project)}
                className={`
                  p-6 border rounded-xl cursor-pointer select-none
                  transition-all duration-300 hover:-translate-y-0.5
                  ${
                    isActive
                      ? "bg-white border-indigo-500 ring-2 ring-indigo-100 shadow-lg text-indigo-600"
                      : "bg-white border-gray-200 shadow-md text-gray-700 hover:shadow-lg"
                  }
                `}
              >
                <div className="flex justify-between items-center">
                  <h3
                    className={`text-xl font-bold transition-colors ${isActive ? "text-indigo-600" : "text-gray-700"}`}
                  >
                    {project.title}
                  </h3>

                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* ستون توضیحات پروژه */}
        <div
          ref={detailsRef}
          className="lg:col-span-7 bg-white border border-indigo-500 ring-2 ring-indigo-100 shadow-xl rounded-2xl p-6 relative min-h-[300px] w-full"
        >
          <div className="mb-6">
            <a
              href={selectedProject.link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-2xl font-bold text-indigo-600 hover:text-indigo-800 hover:underline group"
            >
              {selectedProject.title}
              <FiArrowUpRight className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
          </div>

          <div className="border-t border-gray-100 pt-4">
            {selectedProject.description}
          </div>
        </div>
      </div>
    </Section>
  );
}
