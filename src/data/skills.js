import {
  FaReact,
  FaSass,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaJsSquare,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiVite,
  SiNextdotjs,
  SiMui,
  SiTypescript,
} from "react-icons/si";
import { TbApi } from "react-icons/tb";

export const SKILLS_DATA = [
  { name: "React JS", level: 50, icon: FaReact, color: "#61DAFB" },
  { name: "NextJs", level: 60, icon: SiNextdotjs, color: "#ffffff" },
  { name: "TypeScript", level: 30, icon: SiTypescript, color: "#3178C6" },
  { name: "Javascript", level: 50, icon: FaJsSquare, color: "#F7DF1E" },
  { name: "Tailwind", level: 60, icon: SiTailwindcss, color: "#38BDF8" },
  { name: "HTML5", level: 80, icon: FaHtml5, color: "#E34F26" },
  { name: "CSS3", level: 80, icon: FaCss3Alt, color: "#1572B6" },
  { name: "SCSS/SASS", level: 50, icon: FaSass, color: "#CC6699" },
  { name: "Vite", level: 50, icon: SiVite, color: "#646CFF" },
  { name: "Rest API", level: 50, icon: TbApi, color: "#00DC82" },
  { name: "MUI", level: 60, icon: SiMui, color: "#007FFF" },
  { name: "Bootstrap", level: 50, icon: FaBootstrap, color: "#7952B3" },
  { name: "Git", level: 70, icon: FaGitAlt, color: "#F05032" },
  { name: "Github", level: 70, icon: FaGithub, color: "#ffffff" },
];
