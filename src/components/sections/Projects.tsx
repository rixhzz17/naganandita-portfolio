"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ProjectItem {
  id: string;
  num: string;
  title: string;
  category: string;
  tag: string;
  desc: string;
  tech: string[];
  href: string;
}

const PROJECTS: ProjectItem[] = [
  {
    id: "hydrax",
    num: "01",
    title: "HYDRAX — AI-POWERED MICROPLASTICS DETECTION SYSTEM",
    category: "ENVIRONMENTAL // COMPUTER VISION",
    tag: "Runner-Up — Hack with Uttar Pradesh (₹25,000)",
    desc: "AI-based computer vision system for detecting and classifying microplastics from microscopic images. Integrates dataset preparation, image preprocessing, model training, evaluation, and pipeline deployment on ESP32-CAM.",
    tech: ["Python", "OpenCV", "YOLOv8", "NumPy", "Pandas", "ESP32-CAM", "Embedded Hardware"],
    href: "/work/hydrax"
  },
  {
    id: "apple-orchard",
    num: "02",
    title: "AI-BASED PRECISION APPLE ORCHARD MANAGEMENT USING IoT & DRONE TECHNOLOGY",
    category: "AGRICULTURAL // MULTI-SENSOR AI",
    tag: "Winner — Smart India Hackathon 2024 (₹50,000)",
    desc: "A software-hardware fused system enabling real-time crop monitoring, apple classification, disease detection, and crop counting utilizing drone imagery and multi-spectral IoT sensor telemetry.",
    tech: ["AI Models", "Drone Imaging", "IoT Sensors", "Dataset Prep", "Image Preprocessing", "Evaluation"],
    href: "/work/apple-orchard"
  },
  {
    id: "health-diagnostic-chamber",
    num: "03",
    title: "AI-POWERED HEALTH DIAGNOSTIC CHAMBER",
    category: "HEALTHCARE // EMBEDDED SYSTEM",
    tag: "Selected for L&T Techgium Competition",
    desc: "A software-hardware integrated triage portal for automated health monitoring. Automates multi-sensor data acquisition, preprocessing, and real-time intelligent health screening.",
    tech: ["Sensor-Data Acquisition", "Data Preprocessing", "AI-based Analysis", "Intelligent Screening"],
    href: "/work/health-diagnostic-chamber"
  }
];

export default function Projects() {
  return (
    <section className="py-24 bg-[#FAF8F5] relative border-b border-editorial-charcoal/10" id="work">
      <div className="max-w-6xl mx-auto px-6 md:px-12 z-10 relative">
        
        {/* Section Heading */}
        <div className="flex flex-col gap-3 mb-16">
          <span className="font-mono text-xs text-editorial-terracotta tracking-widest uppercase">
            [ 02 // SELECTED_SYSTEMS ]
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-editorial-charcoal uppercase tracking-tight">
            SELECTED TRANSMISSIONS
          </h2>
          <p className="text-editorial-graphite text-xs font-light max-w-md">
            Typographic record of academic research, neural models and hardware integrations.
          </p>
        </div>

        {/* Project List - Typography Driven */}
        <div className="flex flex-col border-t border-editorial-charcoal/15">
          {PROJECTS.map((project) => {
            return (
              <div 
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 py-10 border-b border-editorial-charcoal/15 items-start group hover:bg-editorial-cream/20 transition-all duration-300 px-4 -mx-4"
              >
                {/* Project Number */}
                <div className="lg:col-span-1 font-mono text-xl md:text-2xl text-editorial-charcoal/30 group-hover:text-editorial-terracotta transition-colors duration-300">
                  {project.num}
                </div>

                {/* Project Category & Status Metadata */}
                <div className="lg:col-span-3 flex flex-col gap-1.5">
                  <span className="font-mono text-[9px] text-editorial-olive uppercase tracking-widest font-bold">
                    {project.category}
                  </span>
                  <span className="font-mono text-[7px] text-editorial-graphite/40 uppercase">
                    SYS_ID: {project.id.toUpperCase()}_LOG
                  </span>
                </div>

                {/* Main Details (Title, Description, Tech, Link) */}
                <div className="lg:col-span-8 flex flex-col items-start gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4 w-full justify-between">
                    <h3 className="text-xl md:text-2xl font-serif text-editorial-charcoal uppercase leading-tight group-hover:text-editorial-terracotta transition-colors duration-300">
                      {project.title}
                    </h3>
                  </div>

                  <span className="font-mono text-[8px] text-editorial-terracotta tracking-widest uppercase border border-editorial-terracotta/20 px-2 py-0.5 rounded bg-editorial-terracotta/5">
                    {project.tag}
                  </span>

                  <p className="text-editorial-graphite text-xs font-light leading-relaxed max-w-3xl">
                    {project.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tech.map((t) => (
                      <span key={t} className="font-mono text-[8px] px-2 py-0.5 rounded bg-editorial-cream border border-editorial-charcoal/5 text-editorial-graphite uppercase">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link 
                    href={project.href}
                    className="inline-flex items-center gap-1.5 font-mono text-[9px] text-editorial-charcoal hover:text-editorial-terracotta uppercase tracking-wider pt-4 font-bold transition-colors"
                  >
                    <span>INSPECT FULL SYSTEM DETAILS</span>
                    <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
