"use client";

import { motion } from "framer-motion";
import { Briefcase, Award, ShieldAlert, BookOpen, GraduationCap } from "lucide-react";
import Image from "next/image";

interface TimelineEvent {
  date: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  iconColor: string;
  bullets: string[];
  image?: string; // Optional related photo asset
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    date: "JUNE – JULY 2026",
    title: "Intern — PCB Assembly using SMT Technology",
    subtitle: "TVS SENSING SOLUTION // MELUR, MADURAI",
    icon: Briefcase,
    iconColor: "text-editorial-terracotta",
    bullets: [
      "Acquired hands-on experience in industrial PCB assembly using Surface Mount Technology (SMT).",
      "Worked on hardware testing, circuit board verification, and inspection.",
      "Participated in industrial hardware-system integration practices and quality assurance checks."
    ]
  },
  {
    date: "JUNE – JULY 2025",
    title: "Embedded Systems & IoT Intern",
    subtitle: "GATEWAY SOFTWARE SOLUTIONS // MADURAI",
    icon: Briefcase,
    iconColor: "text-editorial-terracotta",
    bullets: [
      "Developed software logic and firmware for microcontrollers and IoT nodes.",
      "Conducted system debugging, testing, and hardware component integration.",
      "Handled real-time sensor data acquisition pipelines and telemetry parsing."
    ]
  },
  {
    date: "HACKWITHUP 2025",
    title: "Runner-Up — Microplastics Detection System (Hydrax)",
    subtitle: "AGENTIC AI HACKATHON // CHANDIGARH UNIVERSITY",
    icon: Award,
    iconColor: "text-editorial-olive",
    bullets: [
      "Secured 2nd place and ₹25,000 cash prize among multiple student engineering teams.",
      "Integrated YOLOv8 target detection classifiers on edge microprocessors (ESP32-CAM).",
      "Demonstrated remote real-time environmental water scanning telemetry grids."
    ],
    image: "/assets/hackathon.jpg"
  },
  {
    date: "ADDITIONAL TRAINING",
    title: "Technical Training & Workshops",
    subtitle: "ACADEMIC DEVELOPMENT",
    icon: BookOpen,
    iconColor: "text-editorial-graphite",
    bullets: [
      "Industrial IoRT Training — PSNA College of Engineering and Technology.",
      "Ethical Hacking Workshop — Techbyheart."
    ]
  },
  {
    date: "2023 – 2027",
    title: "B.E. Electronics and Communication Engineering",
    subtitle: "PSNA COLLEGE OF ENGINEERING AND TECHNOLOGY",
    icon: GraduationCap,
    iconColor: "text-editorial-olive",
    bullets: [
      "ECE Undergraduate Specialized in AI, Machine Learning, Deep Learning, Computer Vision, Embedded Systems, and IoT.",
      "Maintained a CGPA of 7.8."
    ]
  },
  {
    date: "2022 – 2023",
    title: "Higher Secondary — Class XII",
    subtitle: "ST. JOSEPH’S MATRIC HIGHER SECONDARY SCHOOL, DINDIGUL",
    icon: GraduationCap,
    iconColor: "text-editorial-graphite",
    bullets: [
      "Completed Class XII higher secondary studies with a score of 76.5%."
    ]
  }
];

export default function Experience() {
  return (
    <section 
      id="timeline" 
      className="relative py-24 md:py-36 overflow-hidden bg-[#FAF8F5]"
    >
      {/* Blueprint Grid layout lines */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[1px] h-3/4 bg-gradient-to-b from-editorial-terracotta/20 via-editorial-olive/5 to-transparent pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-editorial-charcoal">
        
        {/* Section Heading */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 04 // TIMELINE_MARKERS ]</span>
          <div className="flex-grow h-[1px] bg-gradient-to-r from-editorial-charcoal/10 to-transparent" />
        </div>

        <div className="relative">
          {/* Solder grid trace */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-editorial-charcoal/5 -translate-x-1/2 z-0" />
          
          <div className="space-y-16">
            {TIMELINE_EVENTS.map((event, index) => {
              const Icon = event.icon;
              const isEven = index % 2 === 0;
              return (
                <div 
                  key={index} 
                  className={`flex flex-col md:flex-row relative z-10 ${isEven ? "" : "md:flex-row-reverse"}`}
                >
                  
                  {/* Glowing Node Solder Dot */}
                  <div className="absolute left-4 md:left-1/2 top-2.5 w-6 h-6 rounded-full bg-[#FAF8F5] border border-editorial-charcoal/10 flex items-center justify-center -translate-x-1/2 z-20">
                    <div className="w-2 h-2 rounded-full bg-editorial-terracotta engineering-node" />
                  </div>

                  {/* Left Column - Date */}
                  <div className={`w-full md:w-1/2 flex items-center pl-10 md:pl-0 ${isEven ? "md:justify-end md:pr-16" : "md:justify-start md:pl-16"} mb-3 md:mb-0`}>
                    <span className="font-mono text-xs font-bold text-editorial-terracotta tracking-widest bg-editorial-cream/80 border border-editorial-charcoal/10 px-3 py-1 rounded-sm shadow-sm">
                      {event.date}
                    </span>
                  </div>

                  {/* Right Column - Card Panel */}
                  <div className={`w-full md:w-1/2 pl-10 md:pl-0 ${isEven ? "md:pl-16" : "md:pr-16"}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                      className="p-6 rounded border border-editorial-charcoal/10 bg-editorial-cream/35 hover:border-editorial-terracotta/30 transition-all group relative"
                    >
                      <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                        LOG_ENTRY // {index.toString().padStart(2, "0")}
                      </div>

                      {/* Header details */}
                      <div className="flex items-center gap-3.5 mb-5">
                        <div className={`p-2.5 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 ${event.iconColor}`}>
                          <Icon size={14} />
                        </div>
                        <div>
                          <h4 className="font-serif text-sm font-bold text-editorial-charcoal tracking-wide uppercase leading-tight">
                            {event.title}
                          </h4>
                          <span className="font-mono text-[8px] text-editorial-olive tracking-wider uppercase block mt-1.5 font-bold">
                            {event.subtitle}
                          </span>
                        </div>
                      </div>

                      {/* Bullet highlights */}
                      <ul className="list-none text-editorial-graphite text-xs font-light leading-relaxed space-y-2 mb-2">
                        {event.bullets.map((bullet, bIdx) => (
                          <li key={bIdx} className="flex items-start gap-2">
                            <span className="text-editorial-terracotta mt-1">▪</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Hackathon award image */}
                      {event.image && (
                        <div className="relative w-full aspect-[16/10] rounded border border-editorial-charcoal/10 overflow-hidden bg-editorial-cream mt-4 p-1">
                          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-editorial-terracotta/40" />
                          <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-editorial-terracotta/40" />
                          
                          <div className="relative w-full h-full rounded overflow-hidden">
                            <Image
                              src={event.image}
                              alt="HackWithUP Winners ceremony check stage presentation"
                              fill
                              sizes="500px"
                              className="object-cover saturate-50 hover:saturate-100 transition-all duration-500"
                            />
                            
                            <div className="absolute bottom-2 left-2 bg-[#FAF8F5]/90 border border-editorial-charcoal/10 px-3 py-1 rounded font-mono text-[7px] text-editorial-charcoal uppercase">
                              🏆 STAGE PRESENTATION CHECK // ₹25,000 INR
                            </div>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
