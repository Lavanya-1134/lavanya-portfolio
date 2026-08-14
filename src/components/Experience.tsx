"use client";

import { motion } from "framer-motion";
import { Briefcase, Globe } from "lucide-react";

const experiences = [
  {
    icon: <Briefcase size={28} />,
    company: "Gurudev Creations",
    role: "Editor • Graphic Designer • Digital Designer",
    status: "Current",
    color: "from-cyan-500 to-blue-600",
    skills: [
      "Graphic Design",
      "Digital Design",
      "Social Media Creatives",
      "Brand Identity",
      "Poster & Banner Design",
      "Video Editing",
    ],
  },
  {
    icon: <Globe size={28} />,
    company: "CSSB",
    role: "Frontend Developer",
    status: "Ongoing",
    color: "from-blue-500 to-cyan-500",
    skills: [
      "Official Website Development",
      "Responsive UI",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Performance Optimization",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-blue-500/10 blur-[180px] rounded-full" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[180px] rounded-full" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] text-blue-400">
            Experience
          </p>

          <h2 className="text-5xl font-bold mt-4">
            Professional Experience
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
            My professional journey includes creative design, digital
            branding and modern web development helping organizations
            build impactful digital experiences.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-8">

          {experiences.map((exp, index) => (

            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              whileHover={{
                y: -8,
              }}
              className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-8
              hover:border-cyan-300/50
              hover:shadow-[0_0_40px_rgba(59,130,246,0.18)]
              transition-all
              duration-300
              "
            >

              {/* Gradient Top Line */}
              <div
                className={`absolute top-0 left-0 h-1 w-full bg-gradient-to-r ${exp.color}`}
              />

              {/* Header */}
              <div className="flex items-center justify-between mb-8">

                <div className="flex items-center gap-4">

                  <div
                    className={`
                    w-14
                    h-14
                    rounded-xl
                    bg-gradient-to-r
                    ${exp.color}
                    flex
                    items-center
                    justify-center
                    `}
                  >
                    {exp.icon}
                  </div>

                  <div>

                    <h3 className="text-2xl font-bold">
                      {exp.company}
                    </h3>

                    <p className="text-gray-400">
                      {exp.role}
                    </p>

                  </div>

                </div>

                <span
                  className="
                  px-4
                  py-2
                  rounded-full
                  bg-green-500/20
                  text-green-400
                  text-sm
                  border
                  border-green-500/20
                  "
                >
                  {exp.status}
                </span>

              </div>

              {/* Skills */}
              <div className="grid sm:grid-cols-2 gap-4">

                {exp.skills.map((skill) => (

                  <div
                    key={skill}
                    className="
                    flex
                    items-center
                    gap-3
                    bg-white/5
                    rounded-xl
                    px-4
                    py-3
                    border
                    border-white/5
                    hover:border-cyan-300/40
                    transition
                    "
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-400" />

                    <span className="text-gray-300">
                      {skill}
                    </span>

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
