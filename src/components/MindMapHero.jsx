"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LuUser,
  LuCode,
  LuBriefcase,
  LuGraduationCap,
  LuAward,
} from "react-icons/lu";

const MENU_ITEMS = [
  { id: "about", label: "About Me", icon: LuUser, angle: -150 },
  { id: "skills", label: "Skills", icon: LuCode, angle: -75 },
  { id: "projects", label: "Projects", icon: LuBriefcase, angle: 0 },
  { id: "experience", label: "Experience", icon: LuGraduationCap, angle: 75 },
  { id: "courses", label: "Courses", icon: LuAward, angle: 150 },
];

export default function MindMapHero({ onSelectSection }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredNode, setHoveredNode] = useState(null);
  const [radius, setRadius] = useState(230);

  // 🔴 محاسبه شعاع متناسب با اندازه صفحه نمایش (Responsive Radius)
  useEffect(() => {
    const updateRadius = () => {
      const width = window.innerWidth;
      if (width < 480) {
        setRadius(145); // برای موبایل‌های کوچک
      } else if (width < 640) {
        setRadius(175); // برای موبایل‌های بزرگتر
      } else if (width < 1024) {
        setRadius(200); // برای تبلت
      } else {
        setRadius(240); // برای دسکتاپ
      }
    };

    updateRadius();
    window.addEventListener("resize", updateRadius);
    return () => window.removeEventListener("resize", updateRadius);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#090a0f] text-white">
      {/* پس‌زمینه نئونی */}
      <div className="radial-blur absolute inset-0 pointer-events-none opacity-40">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-purple-600/30 rounded-full blur-[100px] sm:blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] sm:w-[300px] h-[200px] sm:h-[300px] bg-cyan-500/20 rounded-full blur-[80px] sm:blur-[100px]" />
      </div>

      {/* بوم SVG برای رسم خطوط متصل‌کننده */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <AnimatePresence>
          {isOpen &&
            MENU_ITEMS.map((item, index) => {
              const rad = (item.angle * Math.PI) / 180;
              const targetRadius = radius - 20;
              const x = Math.cos(rad) * targetRadius;
              const y = Math.sin(rad) * targetRadius;

              const controlX = x * 0.5 + (y !== 0 ? 0 : 15);
              const controlY = y * 0.5 - (x !== 0 ? 10 : 0);

              return (
                <motion.path
                  key={`line-${item.id}`}
                  d={`M 0 0 Q ${controlX} ${controlY}, ${x} ${y}`}
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth={hoveredNode === item.id ? "3" : "1.5"}
                  filter="url(#glow)"
                  style={{
                    transform: "translate(50vw, 50vh)",
                  }}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  exit={{ pathLength: 0, opacity: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: isOpen ? index * 0.04 : 0,
                    ease: "easeInOut",
                  }}
                />
              );
            })}
        </AnimatePresence>
      </svg>

      {/* دکمه دایره‌ای مرکزی */}
      <motion.div
        className="relative z-20 cursor-pointer flex flex-col items-center"
        style={{ willChange: "transform" }}
        animate={!isOpen ? { y: -10 } : { y: 0 }}
        transition={
          !isOpen
            ? {
                duration: 2.5,
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
              }
            : {
                duration: 0.4,
                ease: "easeInOut",
              }
        }
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="relative group p-1 rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-cyan-500 shadow-[0_0_40px_rgba(168,85,247,0.35)]">
          <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-white/20 bg-black/80 flex items-center justify-center backdrop-blur-md">
            <img
              src="/images/moayad-robot.jpg"
              alt="Profile"
              className="w-full h-full object-cover object-top transition-filter duration-300 group-hover:brightness-110"
            />
          </div>
          <div className="absolute -inset-1 rounded-full bg-cyan-400/20 blur-md group-hover:opacity-100 opacity-40 transition-opacity duration-500" />
        </div>

        <p className="text-center text-[10px] sm:text-xs tracking-widest uppercase text-gray-400 mt-3 font-semibold select-none">
          {isOpen ? "Close Menu" : "Click to Explore"}
        </p>
      </motion.div>

      {/* منوهای ۵ گانه دایره‌ای */}
      <AnimatePresence>
        {isOpen &&
          MENU_ITEMS.map((item, index) => {
            const rad = (item.angle * Math.PI) / 180;
            const x = Math.cos(rad) * radius;
            const y = Math.sin(rad) * radius;
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                className="absolute z-30"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                }}
                initial={{ scale: 0, opacity: 0, x: -x, y: -y }}
                animate={{ scale: 1, opacity: 1, x: "-50%", y: "-50%" }}
                exit={{ scale: 0, opacity: 0, x: -x, y: -y }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.04,
                  ease: "easeOut",
                }}
                onMouseEnter={() => setHoveredNode(item.id)}
                onMouseLeave={() => setHoveredNode(null)}
                onClick={() => onSelectSection?.(item.id)}
              >
                <div className="group relative flex items-center gap-2 sm:gap-3 px-3.5 py-2 sm:px-5 sm:py-3 rounded-xl sm:rounded-2xl bg-[#11131f]/90 border border-white/10 backdrop-blur-xl hover:bg-white/10 hover:border-cyan-400/50 shadow-[0_10px_25px_rgba(0,0,0,0.8)] transition-all duration-300 cursor-pointer">
                  <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-r from-purple-500/0 via-cyan-500/20 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                  <div className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-white/10 text-cyan-400 group-hover:scale-110 group-hover:bg-cyan-500 group-hover:text-black transition-all duration-300 shrink-0">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                  </div>
                  <span className="font-medium text-xs sm:text-sm text-gray-200 group-hover:text-white transition-colors whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              </motion.div>
            );
          })}
      </AnimatePresence>
    </div>
  );
}
