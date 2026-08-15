"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WORK_EXPERIENCE_DATA } from "../data/experience";
import {
  LuX,
  LuBriefcase,
  LuCalendar,
  LuMapPin,
  LuChevronRight,
  LuCircleCheck,
  LuExternalLink,
} from "react-icons/lu";

export default function ExperienceView({ onClose }) {
  const [selectedExp, setSelectedExp] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#050608]/95 select-none overflow-hidden"
    >
      {/* 🔴 هدر ثابت ریسپانسیو */}
      <header className="shrink-0 w-full flex items-center justify-between px-4 sm:px-8 md:px-12 py-4 sm:py-6 border-b border-white/5 bg-[#050608]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
            <LuBriefcase className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Work Experience
            </h3>
            <p className="text-[10px] sm:text-xs text-gray-400">
              Professional career timeline
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="group flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all duration-300"
        >
          <span className="text-[10px] sm:text-xs uppercase tracking-widest font-semibold">
            Close
          </span>
          <LuX className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </header>

      {/* 🟢 لیست شرکت‌ها */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-8 md:p-12 scrollbar-none">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {WORK_EXPERIENCE_DATA.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setSelectedExp(exp)}
              className="group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 hover:border-cyan-400/50 hover:bg-[#121422] transition-all duration-300 cursor-pointer shadow-lg flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-cyan-400 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
                    {exp.type}
                  </span>
                  <LuChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                </div>

                <h4 className="text-lg sm:text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {exp.company}
                </h4>

                <p className="text-xs sm:text-sm font-medium text-gray-300 mt-1">
                  {exp.role}
                </p>

                <div className="flex items-center gap-2 text-[11px] sm:text-xs text-gray-400 mt-3 sm:mt-4">
                  <LuCalendar className="w-3.5 h-3.5 text-purple-400" />
                  <span>{exp.duration}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4 sm:mt-6">
                {exp.techs.map((tech) => (
                  <span
                    key={tech}
                    className="text-[9px] sm:text-[10px] px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md bg-white/5 text-gray-400 border border-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔵 مدال جزئیات شرکت */}
      <AnimatePresence>
        {selectedExp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedExp(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[85vh] sm:max-h-[80vh] overflow-y-auto p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] text-white scrollbar-thin scrollbar-thumb-white/10"
            >
              <button
                onClick={() => setSelectedExp(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <LuX className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              <div className="mb-5 sm:mb-6 border-b border-white/10 pb-5 sm:pb-6 pr-8">
                <span className="text-[10px] sm:text-xs font-semibold text-cyan-400 tracking-wider uppercase">
                  {selectedExp.role}
                </span>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedExp.company}
                </h2>

                <div className="flex flex-wrap gap-3 sm:gap-4 text-[11px] sm:text-xs text-gray-400 mt-3 sm:mt-4">
                  <div className="flex items-center gap-1.5">
                    <LuCalendar className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-purple-400" />
                    <span>{selectedExp.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <LuMapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400" />
                    <span>{selectedExp.location}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 sm:space-y-3 mb-6 sm:mb-8">
                <h5 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2">
                  Responsibilities & Achievements:
                </h5>
                {selectedExp.description.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-2.5 sm:gap-3"
                  >
                    <LuCircleCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mb-6 sm:mb-8">
                <h5 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2.5 sm:mb-3">
                  Technologies & Skills:
                </h5>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {selectedExp.techs.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] sm:text-xs px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-lg sm:rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 🔗 دکمه ورود به سایت شرکت */}
              {selectedExp.siteUrl && (
                <a
                  href={selectedExp.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-xs sm:text-sm font-bold text-white shadow-[0_0_25px_rgba(6,182,212,0.3)] hover:shadow-[0_0_35px_rgba(6,182,212,0.5)] transition-all duration-300"
                >
                  <span>Visit Company Website</span>
                  <LuExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
