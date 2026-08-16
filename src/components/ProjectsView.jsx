"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCES_DATA } from "../data/projects";
import {
  LuX,
  LuBriefcase,
  LuExternalLink,
  LuChevronRight,
  LuGlobe,
  LuLoader,
} from "react-icons/lu";

export default function ProjectsView({ onClose }) {
  const [hoveredCompany, setHoveredCompany] = useState(null);
  const [iframeLoading, setIframeLoading] = useState(true);

  // هاندر برای باز کردن لینک مستقیم هنگام کلیک
  const handleCardClick = (siteUrl) => {
    if (siteUrl) {
      window.open(siteUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#050608]/95 select-none overflow-hidden"
    >
      {/* 🔴 هدر ثابت */}
      <header className="shrink-0 w-full flex items-center justify-between px-4 sm:px-8 md:px-12 py-4 sm:py-6 border-b border-white/5 bg-[#050608]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <LuBriefcase className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Work Experience & Projects
            </h3>
            <p className="text-[11px] sm:text-xs text-gray-400">
              Hover to preview website • Click to visit
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="group flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all duration-300"
        >
          <span className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold">
            Close
          </span>
          <LuX className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </header>

      {/* 🟢 لیست پروژه ها */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-8 md:p-12 scrollbar-none relative">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 z-10 relative">
          {EXPERIENCES_DATA.map((exp, index) => (
            <motion.div
              key={exp.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onMouseEnter={() => {
                if (exp.siteUrl) {
                  setHoveredCompany(exp);
                  setIframeLoading(true);
                }
              }}
              onMouseLeave={() => setHoveredCompany(null)}
              onClick={() => handleCardClick(exp.siteUrl)}
              className="group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 hover:border-cyan-400/80 hover:bg-[#121422] transition-all duration-300 cursor-pointer shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-400 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                    {exp.type}
                  </span>
                  <LuExternalLink className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-cyan-400 transition-all" />
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {exp.company}
                </h4>

                <p className="text-xs sm:text-sm font-medium text-gray-300 mt-1">
                  {exp.role}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-5 sm:mt-6">
                {exp.techs?.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-md bg-white/5 text-gray-400 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
                {exp.techs?.length > 3 && (
                  <span className="text-[10px] px-2 py-0.5 sm:py-1 rounded-md bg-white/5 text-gray-400">
                    +{exp.techs.length - 3}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 🌐 پنجره پیش‌نمایش وب‌سایت در مرکز صفحه هنگام هاور */}
        <AnimatePresence>
          {hoveredCompany && hoveredCompany.siteUrl && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 pointer-events-none z-40 flex items-center justify-center p-4"
            >
              <div className="w-full max-w-3xl h-105 sm:h-120 bg-[#0d0e17] rounded-2xl border border-cyan-500/40 shadow-[0_0_50px_rgba(6,182,212,0.25)] overflow-hidden flex flex-col backdrop-blur-2xl mt-auto">
                <div className="bg-[#141625] px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
                  </div>

                  <div className="flex items-center gap-2 bg-[#050608] px-3 py-1 rounded-lg border border-white/10 text-xs text-gray-300 w-1/2 justify-center truncate">
                    <LuGlobe className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                    <span className="truncate">{hoveredCompany.siteUrl}</span>
                  </div>

                  <div className="text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                    Live Preview
                  </div>
                </div>

                <div className="relative w-full grow bg-black/40">
                  {iframeLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-cyan-400 bg-[#0d0e17]">
                      <LuLoader className="w-8 h-8 animate-spin" />
                      <span className="text-xs font-semibold tracking-wider">
                        Loading Website Preview...
                      </span>
                    </div>
                  )}

                  <iframe
                    src={hoveredCompany.siteUrl}
                    title={hoveredCompany.company}
                    onLoad={() => setIframeLoading(false)}
                    className="w-full h-full border-none pointer-events-none"
                    sandbox="allow-scripts allow-same-origin"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
