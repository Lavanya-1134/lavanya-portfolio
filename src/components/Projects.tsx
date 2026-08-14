"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  CheckCircle2,
  Code2,
  ExternalLink,
  HeartPulse,
  MapPin,
  PawPrint,
  Utensils,
} from "lucide-react";

type Project = {
  name: string;
  eyebrow: string;
  description: string;
  problem: string;
  role: string;
  status: string;
  icon: typeof PawPrint;
  gradient: string;
  iconColor: string;
  technologies: string[];
  features: string[];
};

const projects: Project[] = [
  {
    name: "ResQHub",
    eyebrow: "AI-powered animal rescue platform",
    description:
      "A platform designed to help injured stray animals by connecting people with nearby healthcare resources and support.",
    problem:
      "Getting timely help for an injured animal can be difficult when reporting, finding care, and coordinating support happen in separate places.",
    role: "AI/ML and application development",
    status: "Currently in development",
    icon: PawPrint,
    gradient: "from-cyan-300 via-sky-500 to-blue-600",
    iconColor: "text-cyan-200",
    technologies: ["Python", "Flask", "Firebase", "Machine Learning"],
    features: [
      "Image-based animal injury reporting",
      "Nearby healthcare-center connectivity",
      "Location and contact pathways for support",
      "Donation support with future AI assistance",
    ],
  },
  {
    name: "ServeSmart",
    eyebrow: "Data-driven food donation platform",
    description:
      "An intelligent platform for food donation and redistribution, centered on trustworthy data and practical discovery.",
    problem:
      "Food redistribution needs better ways to work with restaurant data, assess trust, and surface relevant opportunities geographically.",
    role: "Data processing and application development",
    status: "Currently in development",
    icon: Utensils,
    gradient: "from-amber-300 via-orange-500 to-rose-600",
    iconColor: "text-amber-100",
    technologies: ["Python", "Pandas", "Flask", "Data Processing"],
    features: [
      "Restaurant dataset processing",
      "Search and recommendation workflows",
      "AI-driven trust assessment direction",
      "Geospatial analytics and API/database integration",
    ],
  },
];

function LinkPlaceholder({ label, icon: Icon }: { label: string; icon: typeof Code2 }) {
  return (
    <span
      aria-label={`${label} link will be added after deployment`}
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-400"
      title="Add the verified project URL to enable this link"
    >
      <Icon size={16} />
      {label}
    </span>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden px-6 py-28">
      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-500/10 blur-[160px]" />
      <div className="absolute -left-32 bottom-12 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <p className="flex items-center justify-center gap-2 text-sm font-medium uppercase tracking-[0.28em] text-blue-400">
            <BrainCircuit size={17} /> Featured projects
          </p>
          <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Building technology for real-world problems.
          </h2>
          <p className="mt-6 leading-8 text-gray-400">
            Projects at the intersection of AI/ML, data, and thoughtful software
            engineering—built to make useful services easier to access.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project, index) => {
            const Icon = project.icon;

            return (
              <motion.article
                key={project.name}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -8 }}
                className="group relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-7 shadow-2xl shadow-blue-950/15 backdrop-blur-xl transition-colors hover:border-blue-300/35 sm:p-9"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${project.gradient}`} />
                <div className={`absolute -right-24 -top-24 h-52 w-52 rounded-full bg-gradient-to-br ${project.gradient} opacity-10 blur-[80px] transition duration-500 group-hover:opacity-20`} />

                <div className="relative">
                  <div className="flex items-start justify-between gap-5">
                    <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${project.gradient} shadow-lg shadow-blue-950/30`}>
                      <Icon size={27} className={project.iconColor} />
                    </div>
                    <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-1.5 text-xs font-medium text-amber-100">
                      {project.status}
                    </span>
                  </div>

                  <p className="mt-8 text-sm font-medium uppercase tracking-[0.18em] text-blue-300">
                    {project.eyebrow}
                  </p>
                  <h3 className="mt-2 text-3xl font-bold">{project.name}</h3>
                  <p className="mt-4 leading-7 text-gray-300">{project.description}</p>

                  <div className="mt-7 rounded-2xl border border-white/10 bg-[#081025]/70 p-5">
                    <p className="flex items-center gap-2 text-sm font-semibold text-white">
                      <HeartPulse size={17} className="text-blue-300" /> Problem being solved
                    </p>
                    <p className="mt-3 text-sm leading-6 text-gray-400">{project.problem}</p>
                  </div>

                  <div className="mt-7">
                    <p className="mb-3 text-sm font-semibold text-white">Key technical focus</p>
                    <ul className="space-y-3">
                      {project.features.map((feature) => (
                        <li key={feature} className="flex gap-3 text-sm leading-6 text-gray-300">
                          <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-cyan-300" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 flex flex-wrap gap-2.5 border-t border-white/10 pt-7">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-md border border-cyan-300/20 bg-cyan-300/10 px-3.5 py-2 text-sm text-cyan-100"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/10 pt-6">
                    <p className="text-sm text-gray-400">
                      <span className="font-medium text-gray-200">Role:</span> {project.role}
                    </p>
                    <MapPin size={18} className="shrink-0 text-blue-300/70" aria-hidden="true" />
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <LinkPlaceholder label="Live demo soon" icon={ExternalLink} />
                    <LinkPlaceholder label="Repository link soon" icon={Code2} />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-gray-500">
          Verified GitHub and live-demo links will be added as each project is published.
        </p>
      </div>
    </section>
  );
}
