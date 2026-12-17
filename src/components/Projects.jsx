import React from "react";
import { motion as Motion } from "framer-motion";
import { projectsData } from "../data/projectsData";
import ProjectCard from "./ProjectCard";

export const Projects = () => {
  // Card animation variant
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  // Title animation variant
  const titleVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
  <section
  id="project"
  className="bg-color text-color py-12 px-5 sm:px-10 md:px-20"
>

      {/* Section Title */}
      <div className="mb-10 flex flex-col items-center justify-center text-center">
        <Motion.h2
          className="p-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={titleVariants}
        >
          Projects
        </Motion.h2>
        <span
          className="h-px w-24 bg-gradient-to-r from-transparent via-[var(--main-color)] to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Card Grid */}
      <div className="flex flex-wrap justify-center gap-10 max-w-[1200px] mx-auto">
        {projectsData.map((project, index) => (
          <Motion.div
            key={index}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={cardVariants}
            transition={{ delay: index * 0.2 }} // stagger effect
          >
            <ProjectCard {...project} />
          </Motion.div>
        ))}
      </div>
    </section>
  );
};
