"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Download, Cpu } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Leadership", href: "#leadership" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Navbar */}
      <header className="fixed top-4 left-0 right-0 z-50 px-4 flex justify-center">

        <nav
          className="
          w-full
          max-w-7xl
          bg-[#091221]/90
          backdrop-blur-xl
          border
          border-cyan-300/20
          rounded-2xl
          shadow-[0_16px_40px_rgba(0,0,0,0.28)]
          "
        >
          <div className="flex items-center justify-between px-5 py-3">

            {/* Logo */}
            <div className="flex items-center gap-3">

              <div
                className="
                w-10 h-10
                rounded-full
                bg-gradient-to-r
                from-cyan-400
                to-blue-600
                flex items-center justify-center
                "
              >
                <Cpu size={18} />
              </div>

              <div>
                <h3 className="font-bold text-sm md:text-lg">
                  Lavanya Poojari
                </h3>

                <p className="hidden md:block text-xs text-blue-400 uppercase tracking-widest">
                  AI / ML Engineer
                </p>
              </div>

            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center gap-8 text-gray-300">

              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="hover:text-cyan-300 transition duration-300"
                >
                  {link.name}
                </Link>
              ))}

            </div>

            {/* Desktop Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              className="
              hidden lg:flex
              items-center gap-2
              px-5 py-3
              rounded-xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              hover:scale-105
              transition-all
              "
            >
              <Download size={18} />
              Resume
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className="lg:hidden"
            >
              <Menu size={26} />
            </button>

          </div>
        </nav>

      </header>

      {/* Mobile Drawer */}
      <div
        className={`
        fixed
        top-0
        right-0
        h-full
        w-[280px]
        bg-[#08111f]
        border-l
        border-cyan-300/20
        backdrop-blur-xl
        z-[100]
        transform
        transition-transform
        duration-300
        ${
          isOpen
            ? "translate-x-0"
            : "translate-x-full"
        }
      `}
      >

        {/* Close */}
        <div className="flex justify-end p-5">

          <button
            onClick={() => setIsOpen(false)}
          >
            <X size={28} />
          </button>

        </div>

        {/* Mobile Links */}
        <div className="flex flex-col px-8 gap-8 mt-8">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="
              text-lg
              text-gray-300
              hover:text-cyan-300
              transition
              "
            >
              {link.name}
            </Link>
          ))}

          <a
            href="/resume.pdf"
            target="_blank"
            className="
            mt-6
            flex
            items-center
            justify-center
            gap-2
            px-5
            py-3
            rounded-xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            "
          >
            <Download size={18} />
            Resume
          </a>

        </div>

      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="
          fixed
          inset-0
          bg-black/50
          backdrop-blur-sm
          z-[90]
          "
        />
      )}
    </>
  );
}
