"use client";

import { motion } from "framer-motion";
import ThreeWrapper from "../three/ThreeWrapper";
import Magnetic from "../ui/Magnetic";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#FAF8F5] blueprint-grid py-20 md:py-0 border-b border-editorial-charcoal/5"
    >
      {/* Editorial layout lines */}
      <div className="absolute top-24 left-12 right-12 h-[1px] bg-editorial-charcoal/5 pointer-events-none" />
      <div className="absolute bottom-24 left-12 right-12 h-[1px] bg-editorial-charcoal/5 pointer-events-none" />
      <div className="absolute left-24 top-0 bottom-0 w-[1px] bg-editorial-charcoal/5 pointer-events-none hidden lg:block" />
      <div className="absolute right-24 top-0 bottom-0 w-[1px] bg-editorial-charcoal/5 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl mx-auto w-full px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center relative z-10">
        
        {/* Left Side: Headline and copy */}
        <div className="lg:col-span-7 flex flex-col justify-center items-start text-left relative">
          {/* Section index indicator */}
          <span className="font-mono text-[9px] text-editorial-terracotta tracking-widest uppercase mb-4 block">
            [ 00 // INITIAL_SEQUENCE ]
          </span>

          {/* ECE label */}
          <span className="font-mono text-[10px] text-editorial-graphite tracking-widest uppercase mb-3 border border-editorial-charcoal/10 px-3 py-1 bg-editorial-cream/50 rounded-sm">
            ELECTRONICS & COMMUNICATION ENGINEERING
          </span>

          {/* Oversized editorial name */}
          <div className="relative mb-6">
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-serif leading-[0.9] tracking-tight text-editorial-charcoal uppercase select-none">
              NAGANANDITA
              <span className="block text-editorial-terracotta font-serif">ARUMUGAM</span>
            </h1>
          </div>

          {/* Core statement */}
          <div className="font-mono text-xs text-editorial-olive font-bold tracking-widest mb-6 uppercase flex items-center gap-2 border-l-2 border-editorial-olive pl-4">
            AI × COMPUTER VISION × EMBEDDED SYSTEMS
          </div>

          <p className="text-editorial-graphite text-xs md:text-sm max-w-lg leading-relaxed mb-10 font-light tracking-wide">
            Building intelligent systems that connect AI, computer vision, embedded hardware, and real-world data. Specialized in bridging software logic with physical environments.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 items-center">
            <Magnetic>
              <Link
                href="/work"
                className="bg-editorial-charcoal text-editorial-softWhite font-mono text-[10px] uppercase tracking-widest px-6 py-3.5 hover:bg-editorial-terracotta hover:border-editorial-terracotta transition-colors duration-300 flex items-center gap-2 border border-editorial-charcoal shadow-sm"
              >
                VIEW WORK
                <ArrowRight size={11} />
              </Link>
            </Magnetic>

            <Magnetic>
              <Link
                href="/contact"
                className="border border-editorial-charcoal/10 hover:border-editorial-charcoal text-editorial-charcoal font-mono text-[10px] uppercase tracking-widest px-6 py-3.5 transition-colors duration-300 flex items-center gap-2 bg-editorial-cream/30"
              >
                CONTACT
              </Link>
            </Magnetic>
          </div>
        </div>

        {/* Right Side: Editorial Image composition & minimal 3D background */}
        <div className="lg:col-span-5 w-full h-[400px] lg:h-[600px] flex items-center justify-center relative select-none">
          
          {/* Background slow canvas */}
          <div className="absolute inset-0 w-full h-full z-0 opacity-40 pointer-events-none">
            <ThreeWrapper />
          </div>

          {/* Asymmetric portrait image block overlapping details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="absolute z-20 w-44 h-56 md:w-52 md:h-64 border border-editorial-charcoal/10 bg-editorial-cream p-2.5 flex flex-col gap-2.5 shadow-md pointer-events-auto"
          >
            {/* Technical frame corners */}
            <div className="absolute -top-[1px] -left-[1px] w-2.5 h-2.5 border-t border-l border-editorial-terracotta" />
            <div className="absolute -top-[1px] -right-[1px] w-2.5 h-2.5 border-t border-r border-editorial-terracotta" />
            <div className="absolute -bottom-[1px] -left-[1px] w-2.5 h-2.5 border-b border-l border-editorial-terracotta" />
            <div className="absolute -bottom-[1px] -right-[1px] w-2.5 h-2.5 border-b border-r border-editorial-terracotta" />

            {/* Profile Photo */}
            <div className="relative w-full flex-grow overflow-hidden border border-editorial-charcoal/5 bg-[#FAF8F5]">
              <Image
                src="/assets/profile.jpg"
                alt="Naganandita Arumugam Profile"
                fill
                priority
                sizes="(max-width: 768px) 180px, 220px"
                className="object-cover saturate-50 hover:saturate-100 transition-all duration-700 hover:scale-105"
              />
            </div>

            {/* Technical readouts */}
            <div className="font-mono text-[7px] text-editorial-graphite/80 flex flex-col gap-0.5 leading-none uppercase">
              <div className="flex justify-between font-bold">
                <span>SUBJ: NAGANANDITA_A</span>
                <span>ECE: OK</span>
              </div>
              <div className="flex justify-between text-editorial-graphite/50">
                <span>COORD: 10.36N / 77.98E</span>
                <span>SYS_V1.0</span>
              </div>
            </div>
          </motion.div>

        </div>

      </div>

      {/* Side metadata markings */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 font-mono text-[7px] tracking-widest text-editorial-graphite/30 uppercase select-none">
        <span className="rotate-90 origin-left mb-6">AI // INTEGRATION</span>
        <span className="rotate-90 origin-left mb-6">HARDWARE // SOFTWARE</span>
        <span className="rotate-90 origin-left">NODE // TAMIL NADU</span>
      </div>

      <div className="absolute right-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4 font-mono text-[7px] tracking-widest text-editorial-graphite/30 uppercase select-none">
        <span className="-rotate-90 origin-right mt-6">EST: 2023 // 2027</span>
        <span className="-rotate-90 origin-right mt-6">CORE: PHYSICAL_WORLD</span>
        <span className="-rotate-90 origin-right">LATENCY: PURE // NO_CURS</span>
      </div>
    </section>
  );
}
