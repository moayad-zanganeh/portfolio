"use client";

import { motion } from "framer-motion";
import { COURSES_DATA } from "../data/courses";
import { LuX, LuGraduationCap, LuClock, LuBuilding2 } from "react-icons/lu";

export default function CoursesView({ onClose }) {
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
          <div className="p-2 sm:p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <LuGraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              Courses & Certifications
            </h3>
            <p className="text-[10px] sm:text-xs text-gray-400">
              Educational background and training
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

      {/* 🟢 لیست کارت‌های دوره‌ها (با قابلیت اسکرول در موبایل) */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-8 md:p-12 scrollbar-none">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {COURSES_DATA.map((course, index) => {
            const Icon = course.icon;

            return (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative p-5 sm:p-7 md:p-8 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 hover:border-cyan-400/50 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.5)] transition-all duration-500 flex flex-col justify-between overflow-hidden"
              >
                {/* Glow Backdrop Effect */}
                <div
                  className="absolute -right-10 -bottom-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-2xl pointer-events-none"
                  style={{ backgroundColor: course.color }}
                />

                <div>
                  {/* آیکون دوره و برچسب */}
                  <div className="flex items-center justify-between mb-4 sm:mb-6">
                    <div
                      className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center text-xl sm:text-2xl border transition-all duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${course.color}15`,
                        borderColor: `${course.color}40`,
                        color: course.color,
                        boxShadow: `0 0 20px ${course.color}20`,
                      }}
                    >
                      <Icon />
                    </div>

                    <span
                      className="text-[9px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full border backdrop-blur-md"
                      style={{
                        backgroundColor: `${course.color}10`,
                        borderColor: `${course.color}30`,
                        color: course.color,
                      }}
                    >
                      {course.badge}
                    </span>
                  </div>

                  {/* عنوان دوره */}
                  <h4 className="text-lg sm:text-2xl font-black text-white group-hover:text-cyan-400 transition-colors">
                    {course.title}
                  </h4>

                  {/* آکادمی */}
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-300 mt-2.5 sm:mt-4">
                    <LuBuilding2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-cyan-400 shrink-0" />
                    <span className="font-semibold">{course.academy}</span>
                  </div>
                </div>

                {/* مدت زمان / گواهی */}
                <div className="mt-6 sm:mt-8 pt-3 sm:pt-4 border-t border-white/5 flex items-center justify-between text-[11px] sm:text-xs text-gray-400">
                  <span className="text-gray-500 font-medium">
                    Duration / Status:
                  </span>
                  <div className="flex items-center gap-1.5 text-cyan-300 font-bold bg-cyan-500/10 px-2.5 py-1 sm:px-3 sm:py-1 rounded-lg border border-cyan-500/20">
                    <LuClock className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                    <span>{course.hours}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
