"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import {
  LuX,
  LuUser,
  LuMail,
  LuPhone,
  LuMapPin,
  LuGraduationCap,
  LuLinkedin,
  LuGithub,
  LuSparkles,
  LuCalendar,
} from "react-icons/lu";

export default function AboutView({ onClose }) {
  // اطلاعات تماس و شخصی
  const contactInfo = {
    name: "Moayad Zanganeh",
    title: "Front-End Developer",
    email: "moayadzangane@gmail.com",
    born: "2001",
    phone: "0992 741 99 63",
    location: "Tehran",
    linkedin: "https://www.linkedin.com/in/moayed-zanganeh-6901a9209/",
    github: "https://github.com/moayad-zanganeh",
    avatarUrl: "/images/moayad.jpg",
  };

  const softSkills = ["Problem Solving", "Team Work", "Creative Thinking"];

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
            <LuUser className="w-4 h-4 sm:w-5 sm:h-5" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white">
              About Me
            </h3>
            <p className="text-[10px] sm:text-xs text-gray-400">
              Personal bio & contact information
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

      {/* 🟢 محتوای اصلی (قابل اسکرول) */}
      <div className="grow w-full overflow-y-auto p-4 sm:p-6 md:p-12 scrollbar-none">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* ستون سمت چپ: کارت عکس و اطلاعات تماس */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-5 flex flex-col gap-4 sm:gap-6"
          >
            {/* کارت عکس پروفایل */}
            <div className="relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 text-center flex flex-col items-center">
              <div className="relative w-28 h-28 sm:w-36 sm:h-36 rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.2)] mb-3 sm:mb-4">
                <Image
                  src={contactInfo.avatarUrl}
                  alt={contactInfo.name}
                  fill
                  className="object-cover"
                />
              </div>

              <h2 className="text-lg sm:text-xl font-extrabold text-white">
                {contactInfo.name}
              </h2>
              <p className="text-[10px] sm:text-xs font-semibold text-cyan-400 mt-1 uppercase tracking-wider">
                {contactInfo.title}
              </p>
            </div>

            {/* اطلاعات تماس (Contact Info) */}
            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 space-y-4">
              <h4 className="text-xs sm:text-sm font-bold text-white border-b border-white/10 pb-3 uppercase tracking-wider">
                Contact Info
              </h4>

              <div className="space-y-3 sm:space-y-3.5 text-xs">
                <div className="flex items-center gap-3 text-gray-300">
                  <div className="p-2 rounded-lg bg-white/5 text-cyan-400 shrink-0">
                    <LuMail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] text-gray-500">
                      Email
                    </span>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="hover:text-cyan-400 transition-colors truncate block"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <div className="p-2 rounded-lg bg-white/5 text-purple-400 shrink-0">
                    <LuCalendar className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500">
                      Born
                    </span>
                    <span>{contactInfo.born}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <div className="p-2 rounded-lg bg-white/5 text-cyan-400 shrink-0">
                    <LuPhone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500">
                      Phone
                    </span>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="hover:text-cyan-400 transition-colors"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-gray-300">
                  <div className="p-2 rounded-lg bg-white/5 text-purple-400 shrink-0">
                    <LuMapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500">
                      Location
                    </span>
                    <span>{contactInfo.location}</span>
                  </div>
                </div>
              </div>

              {/* شبکه‌های اجتماعی */}
              <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row gap-2.5 sm:gap-3">
                <a
                  href={contactInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-xl bg-[#0077b5]/10 border border-[#0077b5]/30 text-[#0077b5] hover:bg-[#0077b5] hover:text-white transition-all text-xs font-semibold"
                >
                  <LuLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={contactInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 sm:py-2.5 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:bg-white hover:text-black transition-all text-xs font-semibold"
                >
                  <LuGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* ستون سمت راست: توضیحات، تحصیلات و مهارت‌های نرم */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-7 flex flex-col gap-4 sm:gap-6"
          >
            {/* بیوگرافی و توضیحات */}
            <div className="p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 space-y-3 sm:space-y-4">
              <h3 className="text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span>Passionate Front-End Developer</span>
                <LuSparkles className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" />
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                I am a passionate Front-End Developer based in Tehran with a
                strong focus on building modern, high-performance, and visually
                intuitive web applications. Specialized in React.js, Next.js,
                and Tailwind CSS, I turn design concepts into clean,
                maintainable production code.
              </p>

              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                Driven by continuous learning and clean code standards, I enjoy
                solving complex user interface challenges, optimizing web
                performance, and creating seamless digital experiences.
              </p>
            </div>

            {/* تحصیلات (Education) */}
            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 space-y-3 sm:space-y-4">
              <h4 className="text-xs sm:text-sm font-bold text-white border-b border-white/10 pb-3 uppercase tracking-wider flex items-center gap-2">
                <LuGraduationCap className="w-4 h-4 text-purple-400" />
                <span>Education</span>
              </h4>

              <div className="p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/5">
                <h5 className="text-xs sm:text-sm font-bold text-white">
                  Associate Degree in Software Engineering (Graduated 2025)
                </h5>
                <p className="text-[11px] sm:text-xs text-cyan-400 mt-1">
                  Yadgar Imam Khomeini University (RA)
                </p>
              </div>
            </div>

            {/* مهارت‌های نرم (Soft Skills) */}
            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#0d0e17] border border-white/10 space-y-3 sm:space-y-4">
              <h4 className="text-xs sm:text-sm font-bold text-white border-b border-white/10 pb-3 uppercase tracking-wider">
                Soft Skills
              </h4>

              <div className="flex flex-wrap gap-2 sm:gap-2.5">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="text-[11px] sm:text-xs px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg sm:rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 font-semibold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
