"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
    return (
        <section className="relative min-h-screen pt-28 md:pt-32 overflow-hidden flex items-center py-20">
            
            {/* Dark Overlay */}
            <div className="absolute inset-0 -z-20 bg-[#060b14]/65" />

            {/* Background Glow */}
            <div className="absolute inset-0 -z-10">

                <div className="absolute top-20 left-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-500/10 blur-[180px] rounded-full" />

                <div className="absolute bottom-20 right-20 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-cyan-400/10 blur-[180px] rounded-full" />

            </div>

            {/* Floating Particles */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">

                <div className="absolute top-[10%] left-[15%] w-2 h-2 bg-blue-400 rounded-full animate-pulse" />

                <div className="absolute top-[20%] left-[70%] w-1 h-1 bg-cyan-300 rounded-full animate-ping" />

                <div className="absolute top-[45%] left-[60%] w-2 h-2 bg-blue-500 rounded-full animate-pulse" />

                <div className="absolute top-[70%] left-[20%] w-1 h-1 bg-cyan-400 rounded-full animate-ping" />

                <div className="absolute top-[80%] left-[85%] w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />

                <div className="absolute top-[30%] left-[35%] w-1 h-1 bg-blue-300 rounded-full animate-ping" />

            </div>

            <div className="max-w-7xl mx-auto px-6 w-full">

                <div className="grid grid-cols-1 md:grid-cols-[1.2fr_0.8fr] gap-16 items-center">

                    {/* LEFT SIDE */}
                    <motion.div
                        className="text-center md:text-left"
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                    >

                        <div className="inline-flex px-4 py-2 rounded-md border border-cyan-300/25 bg-cyan-300/10 text-cyan-200 text-sm mb-6 font-mono uppercase tracking-[0.14em]">
                            Building Real-World Solutions
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-[1.1]">

                            Hi, I&apos;m

                            <br />

                            <span className="bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                                Lavanya Poojari
                            </span>

                        </h1>

                        <h2 className="mt-6 text-xl md:text-3xl text-gray-300">
                            AI/ML • Python • Data Science • Problem Solving
                        </h2>

                        <p className="mt-6 text-gray-400 text-base md:text-lg max-w-xl mx-auto md:mx-0">
                            I build AI-powered applications and data-driven software that turn real-world challenges into useful, user-focused solutions.
                        </p>

                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-10">

                            <a
                                href="#projects"
                                className="
                px-8 py-4
                rounded-xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                hover:scale-105
                transition-all
                duration-300
                "
                            >
                                View Projects
                            </a>

                            <a
                                href="#contact"
                                className="
                px-8 py-4
                rounded-2xl
                border
                border-white/10
                hover:border-blue-500
                transition
                "
                            >
                                Contact Me
                            </a>

                        </div>

                    </motion.div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1 }}
                        className="relative flex justify-center items-center"
                    >

                        {/* Purple Glow */}
                        <div
                            className="
              absolute
              w-[220px]
              h-[220px]
              sm:w-[280px]
              sm:h-[280px]
              md:w-[420px]
              md:h-[420px]
              bg-cyan-400/15
              rounded-full
              blur-[120px]
              "
                        />

                        {/* Blue Glow */}
                        <div
                            className="
              absolute
              w-[180px]
              h-[180px]
              sm:w-[240px]
              sm:h-[240px]
              md:w-[350px]
              md:h-[350px]
              bg-blue-500/20
              rounded-full
              blur-[100px]
              "
                        />

                        {/* Outer Ring */}
                        <div
                            className="
              absolute
              w-[280px]
              h-[280px]
              sm:w-[340px]
              sm:h-[340px]
              md:w-[470px]
              md:h-[470px]
              rounded-full
              border
              border-cyan-300/30
              "
                        />

                        {/* Rotating Ring */}
                        <div
                            className="
              absolute
              w-[240px]
              h-[240px]
              sm:w-[300px]
              sm:h-[300px]
              md:w-[420px]
              md:h-[420px]
              rounded-full
              border-[4px]
              border-blue-500
              animate-spin-slow
              "
                        />

                        {/* Profile Image */}
                        <div
                            className="
              relative
              z-10
              w-[220px]
              h-[220px]
              sm:w-[260px]
              sm:h-[260px]
              md:w-[360px]
              md:h-[360px]
              rounded-full
              bg-gradient-to-br
              from-cyan-400
              to-blue-600
              p-[4px]
              "
                        >

                            <div className="relative w-full h-full rounded-full overflow-hidden bg-[#060b14]">

                                <Image
                                    src="/images/Profile.jpeg"
                                    alt="Lavanya Poojari"
                                    fill
                                    sizes="(max-width: 639px) 220px, (max-width: 767px) 260px, 360px"
                                    loading="eager"
                                    className="object-cover"
                                />


                            </div>

                        </div>

                        {/* Desktop Glass Card */}
                        <div
                            className="
              hidden md:block
              absolute
              bottom-8
              -right-16
              z-30
              backdrop-blur-xl
              bg-white/5
              border
              border-cyan-300/20
              rounded-2xl
              px-6
              py-4
              shadow-[0_0_30px_rgba(168,85,247,0.15)]
              "
                        >
                            <p className="text-white font-medium">
                                Building AI Solutions
                            </p>

                            <p className="text-sm text-gray-400">
                                For a Smarter Tomorrow
                            </p>
                        </div>

                        {/* Desktop Badge */}
                        <div
                            className="
              hidden md:block
              absolute
              top-16
              -left-10
              z-30
              backdrop-blur-xl
              bg-white/5
              border
              border-blue-500/20
              rounded-2xl
              px-5
              py-3
              "
                        >
                            AI Engineer
                        </div>

                    </motion.div>

                </div>

            </div>

        </section>
    );
}
