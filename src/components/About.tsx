"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Briefcase,
  Code2,
  Download,
  GraduationCap,
  MapPin,
} from "lucide-react";

const profileDetails = [
  {
    label: "Education",
    value: "B.E. in Artificial Intelligence & Machine Learning",
    icon: GraduationCap,
  },
  {
    label: "Focus",
    value: "AI/ML, Python, data science, and practical software",
    icon: BrainCircuit,
  },
  {
    label: "Location",
    value: "Mumbai, Maharashtra",
    icon: MapPin,
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden border-y border-cyan-300/10 bg-[#08111f]/72 px-6 py-28">
      <div className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:linear-gradient(rgba(103,232,249,0.13)_1px,transparent_1px),linear-gradient(90deg,rgba(103,232,249,0.13)_1px,transparent_1px)] [background-size:52px_52px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/45 to-transparent" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-3xl border-b border-slate-700/70 pb-12 text-center"
        >
          <h2 className="text-4xl font-semibold tracking-tight text-slate-50 sm:text-5xl">
            Engineering with context, curiosity, and purpose.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-400">
            I am an AI/ML engineering student who enjoys using software and
            data to make complex, real-world problems easier to solve.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-slate-700/80 bg-[#0b1324] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.22)] sm:p-9"
          >
            <div className="absolute left-0 top-0 h-full w-1 bg-cyan-300" />
            <div className="flex items-center justify-between border-b border-slate-700/80 pb-5">
              <div className="flex items-center gap-3">
                <Code2 size={19} className="text-cyan-300" />
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                  Engineering profile
                </p>
              </div>
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.9)]" />
            </div>

            <h3 className="mt-8 text-2xl font-semibold text-slate-50">How I approach my work</h3>
            <div className="mt-5 space-y-5 text-[15px] leading-7 text-slate-300">
              <p>
                I am currently in my fourth year of Artificial Intelligence and
                Machine Learning Engineering, building a foundation in Python,
                AI/ML, data processing, and web application development.
              </p>
              <p>
                I enjoy moving from a problem statement to a practical solution:
                understanding the users, working with data, and shaping a clear,
                reliable interface around the result.
              </p>
              <p>
                Alongside my technical work, I contribute digital content at
                Gurudev Creations. It has strengthened the communication and
                collaboration I bring to engineering projects.
              </p>
            </div>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex items-center gap-2 border border-cyan-300/35 bg-cyan-300/10 px-5 py-3 text-sm font-semibold text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20"
            >
              <Download size={17} /> Download resume <ArrowUpRight size={15} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="border border-slate-700/80 bg-slate-950/45"
          >
            <div className="flex items-center gap-3 border-b border-slate-700/80 px-7 py-6 sm:px-8">
              <Briefcase size={19} className="text-cyan-300" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400">
                At a glance
              </p>
            </div>

            <dl className="divide-y divide-slate-700/70">
              {profileDetails.map(({ label, value, icon: Icon }, index) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.12 + index * 0.08 }}
                  className="group flex gap-5 px-7 py-7 sm:px-8"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-slate-600 bg-slate-800/70 text-cyan-300 transition group-hover:border-cyan-300/50 group-hover:bg-cyan-300/10">
                    <Icon size={19} />
                  </div>
                  <div>
                    <dt className="font-mono text-xs uppercase tracking-[0.16em] text-slate-500">
                      {label}
                    </dt>
                    <dd className="mt-2 text-[15px] leading-6 text-slate-200">{value}</dd>
                  </div>
                </motion.div>
              ))}
            </dl>

            <div className="m-6 border border-cyan-300/15 bg-cyan-300/[0.045] p-5 sm:m-7">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-cyan-300">Current direction</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">
                Developing AI- and data-led projects that provide useful support
                for people, communities, and everyday systems.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
