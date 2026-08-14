"use client";

import { motion } from "framer-motion";

import {
  FaPython,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiMysql,
  SiVercel,
} from "react-icons/si";

const categories = [
  {
    title: "Programming",
    color: "from-blue-600 to-cyan-500",
    skills: [
      { name: "HTML", icon: <FaHtml5 />, level: 95 },
      { name: "CSS", icon: <FaCss3Alt />, level: 92 },
      { name: "JavaScript", icon: <FaJs />, level: 88 },
      { name: "TypeScript", icon: <SiTypescript />, level: 80 },
      { name: "SQL", icon: <SiMysql />, level: 80 },
    ],
  },
  {
    title: "AI / ML & Data",
    color: "from-cyan-500 to-blue-600",
    skills: [
      { name: "Python", icon: <FaPython />, level: 95 },
      { name: "Machine Learning", icon: <FaPython />, level: 85 },
      { name: "Deep Learning", icon: <FaPython />, level: 75 },
      { name: "NLP", icon: <FaPython />, level: 70 },
      { name: "Computer Vision", icon: <FaPython />, level: 70 },
      { name: "Data Processing", icon: <FaPython />, level: 82 },
    ],
  },
  {
    title: "Development & Tools",
    color: "from-sky-500 to-cyan-600",
    skills: [
      { name: "React", icon: <FaReact />, level: 85 },
      { name: "Next.js", icon: <SiNextdotjs />, level: 82 },
      { name: "Tailwind CSS", icon: <SiTailwindcss />, level: 90 },
      { name: "Git", icon: <FaGitAlt />, level: 90 },
      { name: "GitHub", icon: <FaGithub />, level: 88 },
      { name: "Vercel", icon: <SiVercel />, level: 75 },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden border-y border-cyan-300/10 bg-[#091827]/72 py-28 px-6"
    >
      {/* Glow */}
      <div className="absolute top-20 right-20 w-80 h-80 bg-blue-500/10 blur-[150px] rounded-full" />

      <div className="absolute bottom-20 left-20 w-80 h-80 bg-cyan-500/10 blur-[150px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .6 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[6px] text-blue-400">
            Skills
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Technologies I Work With
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            A practical toolkit for building data-driven applications—from
            Python and AI/ML foundations to modern web development.
          </p>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {categories.map((category, index) => (

            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * .15,
              }}
              className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-8
                hover:border-cyan-300/50
                hover:-translate-y-2
                hover:shadow-[0_0_40px_rgba(59,130,246,0.18)]
                transition-all
                duration-300
              "
            >

              <div
                className={`inline-flex px-5 py-2 rounded-full bg-gradient-to-r ${category.color}`}
              >
                {category.title}
              </div>

              <div className="grid grid-cols-2 gap-6 mt-8">

                {category.skills.map((skill) => (

                  <div
                    key={skill.name}
                    className="
                      flex
                      items-center
                      gap-4
                      p-4
                      rounded-2xl
                      bg-white/5
                      hover:bg-white/10
                      transition
                    "
                  >

                    <div className="text-blue-400 text-3xl">
                      {skill.icon}
                    </div>

                    <h4 className="font-medium">
                      {skill.name}
                    </h4>

                  </div>

                ))}

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}
