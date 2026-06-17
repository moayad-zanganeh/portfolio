import Section from "./Section";

export default function Skills() {
  return (
    <Section>

      <h2 className="text-4xl text-gray-600 font-bold mb-10">
        Skills
      </h2>

<div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {[
          "React JS",
          "SASS",
          "SCSS",
          "Tailwind",
          "Vite",
          "HTML5",
          "CSS3",
          "Bootstrap",
          "Javascript",
          "NextJs",
          "AJAX",
          "Rest API",
          "MUI",
          "Git",
          "Github",
        ].map((skill) => (
          <div
            key={skill}
           className="
  bg-white
  border
  border-gray-200
  shadow-md
  text-gray-500
  rounded-xl

  px-3
  py-3
  md:px-6
  md:py-4

  text-sm
  md:text-base

  text-center
  transition-all
  duration-300

  hover:-translate-y-2
  hover:bg-[#2a2a52]
  hover:text-white
  hover:shadow-xl
"
          >
            {skill}
          </div>
        ))}

      </div>

    </Section>
  );
}