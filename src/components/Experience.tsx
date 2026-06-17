import Section from "./Section";

const experiences = [
    {
    company: "gsafe.ir",
    role: "Front-End Developer",
    date: "June 2026 - Present",
  },
  {
    company: "Rasta Novin Raya",
    role: "Front-End Developer",
    date: "Jan 2024 - Present",
  },
  {
    company: "Charitynabizan.ir",
    role: "Help Desk",
    date: "Apr 2022 - Jan 2024",
  },
  {
    company: "Morbit.Trade",
    role: "Front-End Developer (Intern)",
    date: "Aug 2021 - Apr 2022",
  },
  {
    company: "Alirezamehrabi.com",
    role: "Social Media Specialist",
    date: "Sep 2020 - May 2021",
  },
  {
    company: "Bonyad Iran-China",
    role: "SEO Specialist",
    date: "Apr 2020 - Aug 2020",
  },
];

export default function Experience() {
  return (
    <Section>
<h2 className="text-2xl md:text-3xl lg:text-4xl text-gray-600 font-bold mb-10">
          Experience
      </h2>

      <div className="space-y-5">
        {experiences.map((item) => (
          <div
            key={item.company}
            className="
                    bg-white
                    border
                    border-gray-200
                    shadow-md
                    text-gray-500
                    rounded-xl
                    p-6
                    transition-all
                    duration-300

                    hover:-translate-y-2
                    hover:bg-[#2a2a52]
                    hover:text-white
                    hover:shadow-xl
                    "
          >
            <div>
              <h3 className="text-lg md:text-xl font-semibold">
                {item.role}
              </h3>

              <p className="text-gray-300">
                {item.company}
              </p>
            </div>

            <span className="text-indigo-300 text-sm">
              {item.date}
            </span>
          </div>
        ))}
      </div>
    </Section>
  );
}