"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import LoadingScreen from "@/components/sections/LoadingScreen";
import Navigation from "@/components/sections/Navigation";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/sections/Footer";
import Image from "next/image";
import { ArrowRight, Cpu, CheckCircle2 } from "lucide-react";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loader" onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
          <Navigation />
          
          <main className="flex-grow w-full flex flex-col relative z-10 text-editorial-charcoal">
            {/* 1. HERO SECTION */}
            <Hero />

            {/* 01 // INTRODUCTION */}
            <section className="py-24 border-b border-editorial-charcoal/10 relative overflow-hidden bg-editorial-cream/20" id="intro">
              <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                <div className="md:col-span-4 font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
                  [ 01 // INTRODUCTION ]
                </div>
                <div className="md:col-span-8 flex flex-col gap-6">
                  <h2 className="text-3xl sm:text-4xl font-serif tracking-tight text-editorial-charcoal uppercase leading-tight">
                    AN UNDERGRADUATE RESEARCHER INTEGRATING <span className="text-editorial-olive font-serif">INTELLIGENCE</span> WITH PHYSICAL ARCHITECTURES.
                  </h2>
                  <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl">
                    Electronics and Communication Engineering undergraduate with hands-on experience in Python, Machine Learning, Deep Learning, Computer Vision, and AI-enabled systems. My experience spans across data preprocessing, data analysis, model training, and model evaluation utilizing TensorFlow, CNNs, OpenCV, and YOLOv8. 
                  </p>
                  <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl">
                    Focused on practical applications in environmental, agricultural, and healthcare sectors, integrating AI models with embedded hardware (ESP32-CAM, Raspberry Pi), real-time data streams, and robust hardware–software system integration.
                  </p>
                  <div className="pt-2">
                    <Link 
                      href="/about"
                      className="inline-flex items-center gap-2 font-mono text-[9px] tracking-wider text-editorial-terracotta uppercase hover:text-editorial-charcoal transition-colors group font-bold"
                    >
                      <span>Examine Full Profile</span>
                      <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* 02 // SELECTED_SYSTEMS (Text-Only Project Showcase) */}
            <Projects />

            {/* 03 // HONOR_AND_RECOGNITION (Alternating Achievements Gallery) */}
            <section className="py-28 border-b border-editorial-charcoal/10 bg-[#FAF8F5]" id="honors">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                
                {/* Header */}
                <div className="flex flex-col gap-3 mb-20">
                  <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
                    [ 03 // HONOR_AND_RECOGNITION ]
                  </span>
                  <h2 className="text-3xl md:text-4xl font-serif text-editorial-charcoal uppercase tracking-tight">
                    ACHIEVEMENT ARCHIVE
                  </h2>
                  <p className="text-editorial-graphite text-xs font-light max-w-md">
                    National & state-level innovation honors documenting team solutions and system builds.
                  </p>
                </div>

                {/* Alternating Asymmetric Gallery Grid */}
                <div className="flex flex-col gap-32">
                  
                  {/* SIH Winner (Text Left, Image Right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Text block */}
                    <div className="lg:col-span-5 flex flex-col items-start gap-5">
                      <span className="font-mono text-[9px] text-editorial-olive uppercase tracking-widest font-bold">
                        ACHIEVEMENT / 01
                      </span>
                      
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-xs text-editorial-terracotta tracking-wider uppercase font-bold">
                          SMART INDIA HACKATHON 2024
                        </span>
                        <h3 className="text-3xl md:text-5xl font-serif text-editorial-charcoal tracking-tight uppercase leading-none">
                          WINNER
                        </h3>
                        <span className="font-serif text-sm text-editorial-graphite italic mt-1">
                          Hardware Edition Grand Finale // IIT Roorkee
                        </span>
                      </div>

                      <div className="border-l-2 border-editorial-terracotta pl-4 py-1">
                        <div className="text-3xl md:text-4xl font-mono font-bold text-editorial-charcoal tracking-tight">
                          ₹50,000
                        </div>
                        <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase tracking-widest">
                          CASH GRANT AWARDED
                        </span>
                      </div>

                      <p className="text-editorial-graphite text-xs font-light leading-relaxed max-w-sm">
                        National-level winner for an IoT and drone-enabled precision agriculture solution, featuring multi-spectral crop diagnostics and apple disease profiling.
                      </p>
                    </div>

                    {/* Image block */}
                    <div className="lg:col-span-7 relative border border-editorial-charcoal/10 p-1.5 bg-[#FAF8F5] rounded-sm group overflow-hidden">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full aspect-[16/10] overflow-hidden"
                      >
                        <Image 
                          src="/assets/sih.jpg" 
                          alt="Smart India Hackathon 2024 Winners Trophy Presentation Ceremony"
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 700px"
                          className="object-cover saturate-50 hover:saturate-100 transition-all duration-750"
                        />
                      </motion.div>
                      <div className="absolute top-4 left-4 bg-editorial-charcoal/95 border border-white/10 px-3 py-1 font-mono text-[7px] text-editorial-softWhite uppercase">
                        SIH 2024 STAGE // IIT ROORKEE
                      </div>
                    </div>
                  </div>

                  {/* KGiSL 2nd Prize (Image Left, Text Right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center lg:flex-row-reverse">
                    {/* Image block (Left on desktop) */}
                    <div className="lg:col-span-7 lg:order-1 relative border border-editorial-charcoal/10 p-1.5 bg-[#FAF8F5] rounded-sm group overflow-hidden">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full aspect-[4/3] max-h-[460px] overflow-hidden"
                      >
                        <Image 
                          src="/assets/kgisl.jpg" 
                          alt="KGiSL Kreative Genesis 2026 2nd Prize Presentation stage holding check with trophy"
                          fill
                          sizes="(max-width: 1024px) 100vw, 700px"
                          className="object-cover saturate-50 hover:saturate-100 transition-all duration-750"
                        />
                      </motion.div>
                      <div className="absolute top-4 left-4 bg-editorial-charcoal/95 border border-white/10 px-3 py-1 font-mono text-[7px] text-editorial-softWhite uppercase">
                        KGISL KREATIVE GENESIS 2026 STAGE // GRAND FINALE
                      </div>
                    </div>

                    {/* Text block (Right on desktop) */}
                    <div className="lg:col-span-5 lg:order-2 flex flex-col items-start gap-5">
                      <span className="font-mono text-[9px] text-editorial-olive uppercase tracking-widest font-bold">
                        ACHIEVEMENT / 02
                      </span>
                      
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-xs text-editorial-terracotta tracking-wider uppercase font-bold">
                          KGISL KREATIVE GENESIS 2026
                        </span>
                        <h3 className="text-3xl md:text-5xl font-serif text-editorial-charcoal tracking-tight uppercase leading-none">
                          2ND PRIZE
                        </h3>
                        <span className="font-serif text-sm text-editorial-graphite italic mt-1">
                          50-Hour National-Level Innovation Hackathon
                        </span>
                      </div>

                      <div className="border-l-2 border-editorial-terracotta pl-4 py-1">
                        <div className="text-3xl md:text-4xl font-mono font-bold text-editorial-charcoal tracking-tight">
                          ₹25,000
                        </div>
                        <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase tracking-widest">
                          CASH GRANT AWARDED
                        </span>
                      </div>

                      <p className="text-editorial-graphite text-xs font-light leading-relaxed max-w-sm">
                        Awarded second prize position (1st Runner Up) representing NextGen Coders for engineering functional hardware-software nodes.
                      </p>
                    </div>
                  </div>

                  {/* Hack with Uttar Pradesh 2025 (Text Left, Image Right) */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Text block */}
                    <div className="lg:col-span-5 flex flex-col items-start gap-5">
                      <span className="font-mono text-[9px] text-editorial-olive uppercase tracking-widest font-bold">
                        ACHIEVEMENT / 03
                      </span>
                      
                      <div className="flex flex-col gap-1">
                        <span className="font-mono text-xs text-editorial-terracotta tracking-wider uppercase font-bold">
                          HACK WITH UTTAR PRADESH 2025
                        </span>
                        <h3 className="text-3xl md:text-5xl font-serif text-editorial-charcoal tracking-tight uppercase leading-none">
                          RUNNER-UP
                        </h3>
                        <span className="font-serif text-sm text-editorial-graphite italic mt-1">
                          Agentic AI Founders Hackathon // 2nd Place
                        </span>
                      </div>

                      <div className="border-l-2 border-editorial-terracotta pl-4 py-1">
                        <div className="text-3xl md:text-4xl font-mono font-bold text-editorial-charcoal tracking-tight">
                          ₹25,000
                        </div>
                        <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase tracking-widest">
                          CASH GRANT AWARDED
                        </span>
                      </div>

                      <p className="text-editorial-graphite text-xs font-light leading-relaxed max-w-sm">
                        Awarded 2nd place among multiple student engineering teams for our AI-assisted microplastics detection prototype running custom YOLOv8 model layers on edge hardware.
                      </p>
                    </div>

                    {/* Image block */}
                    <div className="lg:col-span-7 relative border border-editorial-charcoal/10 p-1.5 bg-[#FAF8F5] rounded-sm group overflow-hidden">
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative w-full aspect-[16/9] overflow-hidden"
                      >
                        <Image 
                          src="/assets/hackwithup.jpg" 
                          alt="Hack with Uttar Pradesh 2025 2nd Place Team trophy check ceremony"
                          fill
                          sizes="(max-width: 1024px) 100vw, 700px"
                          className="object-cover saturate-50 hover:saturate-100 transition-all duration-750"
                        />
                      </motion.div>
                      <div className="absolute top-4 left-4 bg-editorial-charcoal/95 border border-white/10 px-3 py-1 font-mono text-[7px] text-editorial-softWhite uppercase">
                        HACKWITHUP 2025 STAGE // CHANDIGARH UNIVERSITY
                      </div>
                    </div>
                  </div>

                </div>

                {/* Minimal Total Tally Summary */}
                <div className="mt-28 p-8 border border-editorial-charcoal/10 bg-editorial-cream/25 rounded-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                  <div className="md:col-span-5 flex flex-col gap-1 font-mono">
                    <span className="text-[8px] text-editorial-graphite/40 uppercase tracking-widest font-bold">
                      TOTAL GRANTS RECEIVED
                    </span>
                    <div className="text-5xl font-serif font-bold text-editorial-terracotta tracking-tight">
                      ₹1,00,000+
                    </div>
                    <span className="text-[8px] text-editorial-graphite uppercase tracking-widest block font-bold">
                      CUMULATIVE HACKATHON EARNINGS
                    </span>
                  </div>

                  <div className="md:col-span-7 flex flex-col gap-4 border-t md:border-t-0 md:border-l border-editorial-charcoal/10 pt-6 md:pt-0 md:pl-8 font-mono text-[10px] text-editorial-graphite uppercase tracking-wider">
                    <div className="flex justify-between items-center border-b border-editorial-charcoal/5 pb-2">
                      <span className="font-bold text-[#1E1E1E]">Smart India Hackathon 2024</span>
                      <span className="text-editorial-olive font-bold">Winner // ₹50,000</span>
                    </div>
                    <div className="flex justify-between items-center border-b border-editorial-charcoal/5 pb-2">
                      <span className="font-bold text-[#1E1E1E]">KGiSL Kreative Genesis 2026</span>
                      <span className="text-editorial-olive font-bold">2nd Prize // ₹25,000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-[#1E1E1E]">Hack with Uttar Pradesh</span>
                      <span className="text-editorial-olive font-bold">Runner-Up // ₹25,000</span>
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* 04 // ENGINEERING_FOCUS */}
            <section className="py-24 border-b border-editorial-charcoal/10 bg-[#FAF8F5] relative" id="focus">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase block mb-12">
                  [ 04 // ENGINEERING_FOCUS ]
                </span>

                <div className="text-center max-w-xl mx-auto mb-16">
                  <h2 className="text-3xl font-serif text-editorial-charcoal uppercase mb-4">
                    SOFTWARE MEETS THE PHYSICAL WORLD
                  </h2>
                  <p className="text-editorial-graphite text-xs font-light">
                    Typographic map outlining the integration pathways bridging computer vision classifiers into embedded microcontrollers and IoT data grids.
                  </p>
                </div>

                {/* Connected SVG blueprint diagram */}
                <div className="w-full max-w-4xl mx-auto p-4 md:p-8 bg-editorial-cream/30 border border-editorial-charcoal/10 rounded relative overflow-x-auto">
                  <div className="min-w-[700px] h-[320px] flex items-center justify-between px-10 relative">
                    
                    {/* Node 1: Software / AI */}
                    <div className="w-32 h-20 border border-editorial-charcoal/20 bg-[#FAF8F5] flex flex-col justify-center items-center text-center p-3 rounded shadow-sm relative z-10">
                      <span className="font-mono text-[8px] text-editorial-terracotta font-bold uppercase tracking-wider mb-1">SOFTWARE × AI</span>
                      <span className="font-serif text-[10px] text-editorial-charcoal leading-tight">TensorFlow, CNN, Python</span>
                    </div>

                    {/* Bridge Line 1 */}
                    <div className="flex-grow h-[1px] border-t border-dashed border-editorial-charcoal/20 relative mx-4">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FAF8F5] border border-editorial-charcoal/10 px-2 py-0.5 rounded font-mono text-[6.5px] text-editorial-olive uppercase">
                        FUSION_BUS
                      </div>
                    </div>

                    {/* Node 2: Computer Vision */}
                    <div className="w-36 h-24 border border-editorial-charcoal/20 bg-[#FAF8F5] flex flex-col justify-center items-center text-center p-3 rounded shadow-sm relative z-10">
                      <span className="font-mono text-[8px] text-editorial-olive font-bold uppercase tracking-wider mb-1">COMPUTER VISION</span>
                      <span className="font-serif text-[10px] text-editorial-charcoal leading-tight">YOLOv8, OpenCV, Image Prep</span>
                    </div>

                    {/* Bridge Line 2 */}
                    <div className="flex-grow h-[1px] border-t border-dashed border-editorial-charcoal/20 relative mx-4">
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FAF8F5] border border-editorial-charcoal/10 px-2 py-0.5 rounded font-mono text-[6.5px] text-editorial-terracotta uppercase">
                        REALTIME_FLOW
                      </div>
                    </div>

                    {/* Node 3: Embedded Hardware */}
                    <div className="w-36 h-20 border border-editorial-charcoal/20 bg-[#FAF8F5] flex flex-col justify-center items-center text-center p-3 rounded shadow-sm relative z-10">
                      <span className="font-mono text-[8px] text-editorial-charcoal font-bold uppercase tracking-wider mb-1">PHYSICAL × IoT</span>
                      <span className="font-serif text-[10px] text-editorial-charcoal leading-tight">ESP32-CAM, Sensors, Relays</span>
                    </div>

                    {/* Vertical connector links to sub layers */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 124 160 L 124 230 L 596 230 L 596 160" fill="none" stroke="rgba(30,30,30,0.06)" strokeWidth="1.5" strokeDasharray="3" />
                      <circle cx="360" cy="230" r="4" fill="#5F634F" />
                    </svg>

                    {/* Central anchor node marker */}
                    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-[#FAF8F5] border border-editorial-charcoal/10 px-4 py-1.5 rounded font-mono text-[8px] text-editorial-charcoal tracking-widest uppercase">
                      SOFTWARE × AI × HARDWARE INTEGRATION
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* 05 // EXPERIENCE */}
            <section className="py-24 border-b border-editorial-charcoal/10 bg-editorial-cream/20" id="experience">
              <div className="max-w-6xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                
                {/* Timelines column */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
                    [ 05 // EXPERIENCE ]
                  </span>
                  
                  <h2 className="text-2xl font-serif text-editorial-charcoal uppercase mb-6">
                    PRACTICAL INTERNSHIPS
                  </h2>

                  <div className="border-l border-editorial-charcoal/10 pl-6 relative space-y-12">
                    
                    {/* Log 1 */}
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1 w-2 h-2 rounded-full bg-editorial-terracotta" />
                      <div className="font-mono text-[8px] text-editorial-terracotta uppercase mb-1 font-bold">June – July 2026</div>
                      <h4 className="text-sm font-bold text-editorial-charcoal uppercase leading-none">
                        Intern — PCB Assembly using SMT Technology
                      </h4>
                      <span className="text-[10px] text-editorial-graphite uppercase mt-1.5 block font-mono">
                        TVS Sensing Solution // Melur, Madurai
                      </span>
                      <p className="text-editorial-graphite text-xs font-light mt-3 leading-relaxed">
                        Acquired hands-on experience in PCB assembly utilizing Surface Mount Technology (SMT), testing circuits, and conducting industrial hardware–system integration protocols.
                      </p>
                    </div>

                    {/* Log 2 */}
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1 w-2 h-2 rounded-full bg-editorial-terracotta" />
                      <div className="font-mono text-[8px] text-editorial-terracotta uppercase mb-1 font-bold">June – July 2025</div>
                      <h4 className="text-sm font-bold text-editorial-charcoal uppercase leading-none">
                        Embedded Systems & IoT Intern
                      </h4>
                      <span className="text-[10px] text-editorial-graphite uppercase mt-1.5 block font-mono">
                        Gateway Software Solutions // Madurai
                      </span>
                      <p className="text-editorial-graphite text-xs font-light mt-3 leading-relaxed">
                        Formulated software logic, debugged firmware drivers, performed hardware components integration, and parsed real-time sensor data feeds.
                      </p>
                    </div>

                  </div>

                  <div className="pt-6 border-t border-editorial-charcoal/5 mt-8">
                    <span className="font-mono text-[8px] text-editorial-graphite uppercase tracking-widest block mb-4 font-bold">
                      ADDITIONAL TECHNICAL TRAINING
                    </span>
                    <ul className="space-y-2 font-mono text-[9px] text-editorial-olive uppercase">
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={11} className="text-editorial-olive" />
                        <span>Industrial IoRT Training — PSNA College of Engineering</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <CheckCircle2 size={11} className="text-editorial-olive" />
                        <span>Ethical Hacking Workshop — Techbyheart</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Education column */}
                <div className="lg:col-span-5 flex flex-col gap-6">
                  <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
                    [ ACADEMIC_LOGS ]
                  </span>
                  
                  <h2 className="text-2xl font-serif text-editorial-charcoal uppercase mb-6">
                    EDUCATION
                  </h2>

                  <div className="flex flex-col gap-8">
                    
                    {/* Education Item 1 */}
                    <div className="p-6 border border-editorial-charcoal/15 bg-[#FAF8F5] rounded flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-[9px] text-editorial-olive font-bold uppercase tracking-wider">
                          2023 – 2027 // CURRENT
                        </span>
                        <span className="font-mono text-[9px] text-editorial-terracotta font-bold uppercase tracking-wider border border-editorial-terracotta/20 px-2 py-0.5 rounded bg-editorial-terracotta/5">
                          CGPA: 7.8
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-editorial-charcoal uppercase leading-snug">
                        B.E. Electronics and Communication Engineering
                      </h4>
                      <span className="text-[10px] text-editorial-graphite font-mono uppercase">
                        PSNA College of Engineering and Technology
                      </span>
                    </div>

                    {/* Education Item 2 */}
                    <div className="p-6 border border-editorial-charcoal/15 bg-[#FAF8F5] rounded flex flex-col gap-2">
                      <div className="flex justify-between items-start">
                        <span className="font-mono text-[9px] text-editorial-olive font-bold uppercase tracking-wider">
                          2022 – 2023 // COMPLETED
                        </span>
                        <span className="font-mono text-[9px] text-editorial-graphite font-bold uppercase tracking-wider border border-editorial-charcoal/10 px-2 py-0.5 rounded bg-editorial-cream">
                          76.5%
                        </span>
                      </div>
                      <h4 className="text-sm font-bold text-editorial-charcoal uppercase leading-snug">
                        Higher Secondary — Class XII
                      </h4>
                      <span className="text-[10px] text-editorial-graphite font-mono uppercase">
                        St. Joseph’s Matric Higher Secondary School, Dindigul
                      </span>
                    </div>

                  </div>
                </div>

              </div>
            </section>

            {/* 06 // PATENTS */}
            <section className="py-24 border-b border-editorial-charcoal/10 bg-editorial-cream/20" id="patents">
              <div className="max-w-6xl mx-auto px-6 md:px-12">
                <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase block mb-12">
                  [ 06 // PATENTS ]
                </span>

                <div className="flex flex-col gap-2 border-b border-editorial-charcoal/5 pb-6 mb-12">
                  <h2 className="text-2xl font-serif text-editorial-charcoal uppercase">
                    FILED PATENTS
                  </h2>
                  <p className="text-editorial-graphite text-xs font-light">
                    Official IP records documenting custom hardware and embedded algorithms configurations.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Patent 1 */}
                  <div className="p-8 border border-editorial-charcoal/10 bg-[#FAF8F5] rounded flex flex-col gap-4">
                    <span className="font-mono text-[8px] text-editorial-terracotta uppercase font-bold tracking-widest">
                      IPR // PATENT FILED
                    </span>
                    <h3 className="text-xl font-serif text-editorial-charcoal uppercase leading-tight">
                      Precision Apple Orchard Management using IoT & Drone Technology
                    </h3>
                    <p className="text-editorial-graphite text-xs font-light leading-relaxed">
                      Filed a patent for an IoT and drone-based system enabling real-time crop monitoring, automatic disease detection, and data-driven agricultural decision making.
                    </p>
                  </div>

                  {/* Patent 2 */}
                  <div className="p-8 border border-editorial-charcoal/10 bg-[#FAF8F5] rounded flex flex-col gap-4">
                    <span className="font-mono text-[8px] text-editorial-terracotta uppercase font-bold tracking-widest">
                      IPR // PATENT FILED
                    </span>
                    <h3 className="text-xl font-serif text-editorial-charcoal uppercase leading-tight">
                      IoT-Based Microplastics Detection System
                    </h3>
                    <p className="text-editorial-graphite text-xs font-light leading-relaxed">
                      Filed a patent for an embedded AI-assisted solution utilizing microscopic imaging algorithms for microplastics detection and real-time water-quality monitoring.
                    </p>
                  </div>
                </div>

              </div>
            </section>

            {/* 07 // CONTACT */}
            <section className="py-28 border-b border-editorial-charcoal/10 text-center bg-[#FAF8F5] blueprint-grid" id="contact">
              <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
                <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
                  [ 07 // CONTACT ]
                </span>
                
                <h2 className="text-4xl sm:text-6xl font-serif text-editorial-charcoal uppercase leading-none">
                  LET&apos;S BUILD <span className="text-editorial-terracotta font-serif">SOMETHING</span> REAL.
                </h2>
                
                <p className="text-editorial-graphite text-xs sm:text-sm font-light max-w-md leading-relaxed">
                  Open to opportunities involving AI, computer vision, embedded systems, IoT, and intelligent hardware–software systems.
                </p>
                
                <div className="pt-6 flex gap-4">
                  <Link 
                    href="/contact"
                    className="px-6 py-3.5 bg-editorial-charcoal text-editorial-softWhite font-mono text-[9px] uppercase tracking-widest hover:bg-editorial-terracotta transition-colors duration-300 shadow-sm font-bold"
                  >
                    INITIATE MESSAGE
                  </Link>
                  <Link 
                    href="/resume"
                    className="px-6 py-3.5 border border-editorial-charcoal/10 text-editorial-charcoal bg-editorial-cream/35 font-mono text-[9px] uppercase tracking-widest hover:border-editorial-charcoal transition-colors duration-300 font-bold"
                  >
                    EXAMINE RESUME
                  </Link>
                </div>
              </div>
            </section>
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}
