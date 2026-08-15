"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCES_DATA } from "../data/projects";
import {
  LuX,
  LuBriefcase,
  LuExternalLink,
  LuChevronRight,
  LuCircleCheck,
} from "react-icons/lu";

export default function ProjectsView({ onClose }) {
  const [selectedCompany, setSelectedCompany] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#050608]/95 select-none overflow-hidden"
    >
      {/* 🔴 هدر ریسپانسیو */}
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
              Select a company to view details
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

      {/* 🟢 لیست شرکت‌ها (شبکه‌بندی ریسپانسیو) */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-8 md:p-12 scrollbar-none">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {EXPERIENCES_DATA.map((exp, index) => (
            <motion.div
              key={exp.id || index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              onClick={() => setSelectedCompany(exp)}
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
              </div>

              {/* برچسب‌های تکنولوژی */}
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
      </div>

      {/* 🔵 مدال ریسپانسیو جزئیات */}
      <AnimatePresence>
        {selectedCompany && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCompany(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl md:max-w-2xl max-h-[85vh] overflow-y-auto p-5 sm:p-8 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.15)] text-white scrollbar-none"
            >
              <button
                onClick={() => setSelectedCompany(null)}
                className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              >
                <LuX className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* عنوان و نقش */}
              <div className="mb-5 sm:mb-6 border-b border-white/10 pb-4 sm:pb-6 pr-8">
                <span className="text-[11px] sm:text-xs font-semibold text-cyan-400 tracking-wider uppercase">
                  {selectedCompany.role}
                </span>
                <h2 className="text-xl sm:text-3xl font-extrabold text-white mt-1">
                  {selectedCompany.company}
                </h2>
              </div>

              {/* مسئولیت‌ها */}
              <div className="space-y-3 mb-6 sm:mb-8">
                <h5 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2">
                  Key Responsibilities:
                </h5>

                {Array.isArray(selectedCompany.description) ? (
                  selectedCompany.description.map((item, index) => (
                    <div
                      key={index}
                      className="flex items-start gap-2.5 sm:gap-3"
                    >
                      <LuCircleCheck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    {selectedCompany.description}
                  </p>
                )}
              </div>

              {/* تکنولوژی‌ها */}
              <div className="mb-6 sm:mb-8">
                <h5 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2.5">
                  Technologies Used:
                </h5>
                <div className="flex flex-wrap gap-1.5 sm:gap-2">
                  {selectedCompany.techs?.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] sm:text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* 🔗 لینک ورود به سایت */}
              {selectedCompany.siteUrl && (
                <a
                  href={selectedCompany.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 sm:py-3.5 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 font-bold text-xs sm:text-sm text-white shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300"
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
