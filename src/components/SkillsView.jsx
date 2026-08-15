"use client";

import { motion } from "framer-motion";
import { SKILLS_DATA } from "../data/skills";
import { LuX, LuCode } from "react-icons/lu";

export default function SkillsView({ onClose }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex flex-col bg-[#050608]/95 select-none overflow-hidden"
    >
      {/* 🔴 هدر */}
      <header className="shrink-0 w-full flex items-center justify-between px-4 sm:px-8 md:px-12 py-4 sm:py-6 border-b border-white/5 bg-[#050608]/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <LuCode className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Technical Skills
            </h3>
            <p className="text-[11px] sm:text-xs text-gray-400">
              Technologies & frameworks
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="group flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 hover:text-white transition-all duration-300"
        >
          <span className="text-[11px] sm:text-xs uppercase tracking-widest font-semibold">
            Close
          </span>
          <LuX className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
        </button>
      </header>

      {/* 🟢 کارت‌های مینیمال (فقط آیکون و اسم) */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-8 md:p-12 scrollbar-none">
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {SKILLS_DATA.map((skill, index) => {
            const IconComponent = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: index * 0.02 }}
                className="group p-4 rounded-2xl bg-[#0d0e17] border border-white/10 hover:border-cyan-500/40 hover:bg-[#121422] transition-all duration-300 flex items-center gap-3"
              >
                {IconComponent && (
                  <div
                    className="p-2.5 rounded-xl bg-white/5 border border-white/5 group-hover:scale-110 transition-transform duration-300 shrink-0"
                    style={{ color: skill.color }}
                  >
                    <IconComponent className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                )}
                <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-cyan-400 transition-colors truncate">
                  {skill.name}
                </h4>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
