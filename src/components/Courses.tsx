import Section from "./Section";

const courses = [
  {
    title: "React JS",
    academy: "Maktab Sharif",
    hours: "320 Hours",
  },
  {
    title: "Network+",
    academy: "Cando",
    hours: "24 Hours",
  },
  {
    title: "WordPress",
    academy: "Abzar WP",
    hours: "Certification",
  },
];

export default function Courses() {
  return (
    <Section>
      <h2 className="text-4xl font-bold text-gray-600 mb-10">
        Courses
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <div
            key={course.title}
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
            <h3 className="text-xl font-semibold mb-2">
              {course.title}
            </h3>

            <p className="text-gray-300">
              {course.academy}
            </p>

            <p className="text-indigo-300 text-sm mt-2">
              {course.hours}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}