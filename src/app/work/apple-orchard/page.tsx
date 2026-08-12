"use client";

import Link from "next/link";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { ArrowLeft, ArrowRight, Cpu, Compass } from "lucide-react";

export default function AppleOrchardPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      
      <main className="flex-grow w-full pt-32 pb-24 relative z-10 px-6 md:px-12 text-editorial-charcoal">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          {/* Back button */}
          <div>
            <Link 
              href="/work" 
              className="inline-flex items-center gap-2 font-mono text-[9px] text-editorial-terracotta uppercase tracking-widest hover:text-editorial-charcoal transition-colors font-bold"
            >
              <ArrowLeft size={10} />
              <span>Back to Showcase</span>
            </Link>
          </div>

          {/* Hero Header */}
          <div className="flex flex-col gap-5 border-b border-editorial-charcoal/10 pb-8">
            <span className="font-mono text-[9px] text-editorial-olive tracking-widest uppercase">
              02 // PROJECT_CASE_STUDY
            </span>
            <h1 className="text-3xl md:text-5xl font-serif tracking-tight text-editorial-charcoal uppercase leading-none">
              AI-Based Precision Apple Orchard Management using IoT & Drone Technology
            </h1>
            <span className="font-mono text-[10px] text-editorial-olive tracking-widest uppercase border border-editorial-olive/20 px-3 py-1 rounded bg-editorial-olive/5 self-start font-bold">
              Winner — Smart India Hackathon 2024 (₹50,000 // Hardware Edition)
            </span>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl mt-2">
              A software-hardware fused precision agricultural monitoring system enabling real-time crop analysis, disease profiling, and Apple counting utilizing drone imaging and multi-spectral IoT sensors telemetry.
            </p>
            
            {/* Metadata badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["AI Models", "Drone Imaging", "IoT Sensors", "Dataset Prep", "Image Preprocessing", "Evaluation"].map((tag) => (
                <span 
                  key={tag} 
                  className="px-2.5 py-1 rounded bg-editorial-cream border border-editorial-charcoal/5 font-mono text-[8px] uppercase tracking-widest text-editorial-graphite"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Abstract Concept Visualizer */}
          <div className="relative w-full h-80 rounded border border-editorial-charcoal/10 bg-editorial-cream/30 overflow-hidden flex flex-col items-center justify-center p-6 select-none blueprint-grid">
            <div className="absolute top-4 left-4 font-mono text-[8px] text-editorial-olive uppercase font-bold">
              🛰️ Orchard UAV Multi-Spectral Grid Telemetry
            </div>

            <svg className="w-full h-full max-w-sm" viewBox="0 0 200 200">
              {/* Orchard Grid Map */}
              <rect x="30" y="30" width="140" height="140" fill="none" stroke="rgba(95, 99, 79, 0.15)" strokeWidth="1" />
              
              {/* Drone path line */}
              <path d="M 40 40 L 160 40 L 160 80 L 40 80 L 40 120 L 160 120 L 160 160 L 40 160" fill="none" stroke="rgba(194, 93, 66, 0.2)" strokeWidth="1" strokeDasharray="3" />
              
              {/* Bounding box target on trees */}
              <g className="animate-pulse">
                <circle cx="100" cy="80" r="12" fill="none" stroke="#5F634F" strokeWidth="1" />
                <rect x="85" y="65" width="30" height="30" fill="none" stroke="#5F634F" strokeWidth="0.5" strokeDasharray="2" />
                <text x="85" y="60" fill="#5F634F" fontSize="4.5" fontFamily="monospace" fontWeight="bold">TREE_08: HEALTHY // COUNT: 42</text>
              </g>

              <g className="delay-500 animate-pulse">
                <circle cx="60" cy="120" r="10" fill="none" stroke="#C25D42" strokeWidth="1" />
                <rect x="48" y="108" width="24" height="24" fill="none" stroke="#C25D42" strokeWidth="0.5" strokeDasharray="2" />
                <text x="48" y="103" fill="#C25D42" fontSize="4.5" fontFamily="monospace" fontWeight="bold">TREE_12: SCAB_DETECTED // 91%</text>
              </g>

              {/* Drone symbol node */}
              <circle cx="100" cy="40" r="4" fill="#C25D42" />
              <line x1="90" y1="40" x2="110" y2="40" stroke="#C25D42" strokeWidth="0.5" />
            </svg>
            
            <div className="absolute bottom-3 right-3 font-mono text-[7px] text-editorial-olive uppercase">
              [ altitude: 15m // uav active ]
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 text-xs">
            
            {/* Main narrative */}
            <div className="md:col-span-8 flex flex-col gap-8">
              
              {/* Overview */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  01 // OVERVIEW
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  This system offers a multi-sensor agricultural mapping node designed to support orchard yields. Deployed via custom drones and embedded fields sensors arrays, the system registers crop health indexes, conducts Apple classification, disease profiling, and provides yield forecasts.
                </p>
              </div>

              {/* Problem */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  02 // PROBLEM STATEMENT
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Manual orchard inspection requires significant labor, does not scale, and fails to diagnose diseases (e.g. apple scab or rot) early. Standard remote imaging lacks ground-level validation, and field sensors are often isolated from spatial maps.
                </p>
              </div>

              {/* Approach */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  03 // THE APPROACH
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  We integrated drone aerial imagery and ground-based sensor networks. High-resolution orthomosaic maps are fed to crop classification models. Detections count fruits, classify trees, and check for disease indicators, validating data feeds locally.
                </p>
              </div>

              {/* System Architecture */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  04 // SYSTEM PIPELINE
                </h3>
                <div className="p-4 bg-editorial-cream border border-editorial-charcoal/5 rounded font-mono text-[8px] text-editorial-olive leading-relaxed uppercase">
                  UAV orthomosaic feed + ground IoT telemetry ──&gt; image downscaling ──&gt; multi-spectral classification models ──&gt; apple counting + disease segmentation ──&gt; crop dashboard analytics
                </div>
              </div>

              {/* Contribution */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  05 // MY CONTRIBUTION
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Responsible for dataset collection, preprocessing, custom training of the apple classification models, disease segmentation tests, and agricultural yield evaluations. Designed the physical-digital data mapping structures.
                </p>
              </div>

              {/* Application */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  06 // AGRICULTURAL UTILITY
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Enables precision crop monitoring, providing orchard managers with tree-by-tree health details, micro-climate insights, and data-driven agricultural mapping grids.
                </p>
              </div>

              {/* Achievements */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  07 // AWARD WIN
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Awarded First Prize (Winner) at the national Smart India Hackathon (SIH) 2024, Hardware Edition. The project secured a grant of ₹50,000 and national recognition for innovative technical execution.
                </p>
              </div>

            </div>

            {/* Sidebar metadata */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded border border-editorial-charcoal/10 bg-editorial-cream/30 flex flex-col gap-5 font-mono text-[10px]">
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">domain</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Precision Agriculture</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">inputs</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Drone UAV / IoT Sensors</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">modules</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Apple count & classification</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">recognition</span>
                  <span className="text-editorial-olive uppercase font-bold">SIH 2024 WINNER (₹50,000)</span>
                </div>
              </div>
            </div>

          </div>

          {/* Related work / Navigation Footer */}
          <div className="flex justify-between items-center border-t border-editorial-charcoal/10 pt-12 mt-8">
            <Link 
              href="/work/hydrax"
              className="inline-flex items-center gap-2 font-mono text-[9px] text-editorial-terracotta uppercase tracking-widest hover:text-editorial-charcoal transition-colors group font-bold"
            >
              <ArrowLeft size={10} className="transform group-hover:-translate-x-1 transition-transform" />
              <span>Examine Previous Project</span>
            </Link>
            
            <Link 
              href="/work/health-diagnostic-chamber"
              className="inline-flex items-center gap-2 font-mono text-[9px] text-editorial-terracotta uppercase tracking-widest hover:text-editorial-charcoal transition-colors group font-bold"
            >
              <span>Examine Next Project</span>
              <ArrowRight size={10} className="transform group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
