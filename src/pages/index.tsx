import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Sidebar from "@/components/Sidebar";
import Timeline from "@/components/Timeline";

import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Courses from "@/components/Courses";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const [active, setActive] = useState(0);

 useEffect(() => {
  const itemsCount = 4;

  ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",

    onUpdate: (self) => {
      const progress = self.progress;

      const currentStep = Math.min(
        itemsCount - 1,
        Math.floor(progress * itemsCount)
      );

      setActive(currentStep);
    },
  });

  return () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}, []);

  return (
<main className="flex flex-col lg:flex-row bg-[#f8f8f8]">
      <Sidebar />

<section
  className="
    flex-1
    relative
    px-4
    sm:px-6
    md:px-10
    lg:px-20
    py-8
    lg:py-20
  "
>
  
        <Timeline active={active} />

<div className="space-y-16 md:space-y-24 lg:space-y-40">
          <section data-index="0">
            <Skills />
          </section>

          <section data-index="1">
            <Projects />
          </section>

          <section data-index="2">
            <Experience />
          </section>

          <section data-index="3">
            <Courses />
          </section>

        </div>

      </section>

    </main>
  );
}