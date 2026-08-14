"use client";

import Link from "next/link";
import { X, Download } from "lucide-react";

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileDrawer({
  isOpen,
  onClose,
}: MobileDrawerProps) {
  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Leadership", href: "#leadership" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`
          fixed inset-0 z-40
          bg-black/50
          backdrop-blur-sm
          transition-opacity duration-300
          ${
            isOpen
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* Drawer */}
      <aside
        className={`
          fixed top-0 right-0 z-50
          h-screen w-[300px]
          bg-[#0B1020]
          border-l border-blue-500/20
          backdrop-blur-xl
          transition-transform duration-300
          ${
            isOpen
              ? "translate-x-0"
              : "translate-x-full"
          }
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">

          <div>
            <h3 className="font-bold text-lg">
              Lavanya Poojari
            </h3>

            <p className="text-xs text-blue-400 uppercase tracking-widest">
              AI / ML Engineer
            </p>
          </div>

          <button onClick={onClose}>
            <X size={28} />
          </button>

        </div>

        {/* Navigation */}
        <div className="flex flex-col p-6 gap-6">

          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={onClose}
              className="
                text-lg
                text-gray-300
                hover:text-blue-400
                transition
                border-b
                border-white/5
                pb-3
              "
            >
              {link.name}
            </Link>
          ))}

          {/* Resume Button */}
          <a
            href="/resume.pdf"
            target="_blank"
            className="
              mt-4
              flex
              items-center
              justify-center
              gap-2
              px-5
              py-3
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-blue-600
              hover:scale-105
              transition
            "
          >
            <Download size={18} />
            Resume
          </a>

        </div>

        {/* Footer */}
        <div className="absolute bottom-8 left-6 right-6">

          <div
            className="
            rounded-2xl
            border
            border-cyan-300/20
            bg-white/5
            backdrop-blur-lg
            p-4
            "
          >
            <p className="font-medium">
              🚀 Building AI Solutions
            </p>

            <p className="text-sm text-gray-400 mt-1">
              Creating impactful digital experiences.
            </p>
          </div>

        </div>

      </aside>
    </>
  );
}
