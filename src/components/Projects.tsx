import Section from "./Section";
import { FaGithub } from "react-icons/fa";

const projects = [
  {
    title: "Online Shop",
    link: "https://github.com/moayad-zanganeh/online-shop",
  },
  {
    title: "Shoe Stores",
    link: "https://github.com/moayad-zanganeh/shoe-stores",
  },
  {
    title: "Calculator In JavaScript",
    link: "https://github.com/moayad-zanganeh/calculator",
  },
  {
    title: "Ticket Sales",
    link: "https://github.com/moayad-zanganeh/ticket-sales",
  },
  {
    title: "Form Instagram",
    link: "https://github.com/moayad-zanganeh/form-instagram",
  },
  {
    title: "Page Web",
    link: "https://github.com/moayad-zanganeh/page-web",
  },
];

export default function Projects() {
  return (
    <Section>
      <h2 className="text-4xl text-gray-600 font-bold mb-10">
        Projects
      </h2>

<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project) => (
          <div
            key={project.title}
           className="
  bg-white
  border
  border-gray-200
  shadow-md
  text-gray-500
  rounded-xl

  p-4
  md:p-6

  transition-all
  duration-300

  hover:-translate-y-2
  hover:bg-[#2a2a52]
  hover:text-white
  hover:shadow-xl
"
          >
            <h3 className="text-xl font-semibold mb-4">
              {project.title}
            </h3>

            <a
              href={project.link}
              target="_blank"
              className="
                flex
                items-center
                gap-2
                text-indigo-300
                text-sm
              "
            >
              <FaGithub />
              Github Repository
            </a>
          </div>
        ))}
      </div>
    </Section>
  );
}