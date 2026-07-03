import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";
import { MdLocalPhone } from "react-icons/md";

export default function Sidebar() {
  return (
    <aside
      className="
    w-full
    lg:w-[350px]
    relative
    lg:sticky
    top-0
    h-auto
    lg:h-screen
    bg-[#f5f5f5]
    border-b
    lg:border-b-0
    lg:border-r
    border-[#e5e5e5]
    shadow-lg
    p-4
    md:p-6
    overflow-y-visible
    lg:overflow-y-auto
    scrollbar-hide
  "
    >
      {/* PROFILE IMAGE */}
      <img
        src="/mr.zanganeh.jpeg"
        className="
    w-32
    h-32
    md:w-40
    md:h-40

    rounded-full
    object-cover
    object-[0_-10px]

    mx-auto
  "
      />

      {/* NAME */}
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mt-6 text-center">
        {" "}
        Moayad Zanganeh
      </h1>

      {/* TITLE */}
      <p className="text-sm md:text-base text-center text-gray-500 mt-2">
        Front-End Developer
      </p>

      {/* ABOUT TEXT */}
      <p className="text-sm text-gray-600 mt-6 leading-6">
        Hi! I’m Moayad Zanganeh, a Computer Engineering student at Islamic Azad
        University, Yadegar-e-Imam Khomeini Branch, specializing in Front-End
        Development. My passion for learning new technologies, designing modern
        user interfaces, and problem-solving drives me to constantly grow and
        improve in my programming journey.
      </p>

      {/* CONTACT */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
          Contact Info
        </h2>

        <div className="flex flex-col gap-2 my-2">
          {/* EMAIL */}
          <a
            href="mailto:moayadzangane@gmail.com"
            className="text-[#2a2a52] card flex items-center gap-3 p-2 rounded-md transition-all cursor-pointer"
          >
            <FaEnvelope />
            <span>moayadzangane@gmail.com</span>
          </a>

          {/* PHONE */}
          <a
            href="tel:+989927419963"
            className="text-[#2a2a52] card flex items-center gap-3 p-2 rounded-md transition-all cursor-pointer"
          >
            <MdLocalPhone />
            <span>09927419963</span>
          </a>

          {/* LINKEDIN */}
          <a
            href="https://www.linkedin.com/in/moayed-zanganeh-6901a9209/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2a2a52] card flex items-center gap-3 p-2 rounded-md transition-all cursor-pointer"
          >
            <FaLinkedin />
            <span>linkedin.com/in/moayed-zanganeh</span>
          </a>

          {/* GITHUB */}
          <a
            href="https://github.com/moayad-zanganeh"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#2a2a52] card flex items-center gap-3 p-2 rounded-md transition-all cursor-pointer"
          >
            <FaGithub />
            <span>github.com/moayad-zanganeh</span>
          </a>
        </div>
      </div>

      {/* EDUCATION */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
          Education
        </h2>

        <p className="mt-3 text-sm text-gray-600 leading-6">
          Bachelor of Computer Engineering (Software Engineering Track)
          <br />
          Entry Year: 1405 (2026)
        </p>
      </div>

      {/* SOFT SKILLS */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold text-gray-800 border-b pb-2">
          Soft Skills
        </h2>

        <ul className="mt-3 space-y-2 text-sm text-gray-600 list-disc pl-5">
          <li>Problem Solving</li>
          <li>Team Work</li>
          <li>Creative Thinking</li>
        </ul>
      </div>
    </aside>
  );
}
