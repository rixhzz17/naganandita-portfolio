"use client";

import Link from "next/link";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { ArrowLeft, ArrowRight, Microscope, Target } from "lucide-react";

export default function HydraxPage() {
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
              01 // PROJECT_CASE_STUDY
            </span>
            <h1 className="text-3xl md:text-5xl font-serif tracking-tight text-editorial-charcoal uppercase leading-none">
              Hydrax — AI-Powered Microplastics Detection System
            </h1>
            <span className="font-mono text-[10px] text-editorial-terracotta tracking-widest uppercase border border-editorial-terracotta/20 px-3 py-1 rounded bg-editorial-terracotta/5 self-start">
              Runner-Up — Hack with Uttar Pradesh (₹25,000 // 2nd Place)
            </span>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl mt-2">
              AI-based computer vision system for detecting and classifying microplastics from microscopic images. Running edge YOLOv8 detection models compiled on ESP32-CAM nodes.
            </p>
            
            {/* Metadata badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Python", "OpenCV", "YOLOv8", "NumPy", "Pandas", "ESP32-CAM", "Embedded Hardware"].map((tag) => (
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
            <div className="absolute top-4 left-4 font-mono text-[8px] text-editorial-graphite uppercase">
              🔬 Microscope Scanner Matrix Simulation
            </div>

            <svg className="w-full h-full max-w-sm" viewBox="0 0 200 200">
              {/* Microscope circle */}
              <circle cx="100" cy="100" r="80" fill="none" stroke="rgba(30, 30, 30, 0.08)" strokeWidth="1.5" />
              <circle cx="100" cy="100" r="50" fill="none" stroke="rgba(30, 30, 30, 0.05)" strokeWidth="1" strokeDasharray="3" />
              
              {/* Bounding Detections */}
              <g className="animate-pulse">
                <rect x="75" y="75" width="20" height="20" fill="none" stroke="#C25D42" strokeWidth="1" />
                <text x="75" y="70" fill="#C25D42" fontSize="5" fontFamily="monospace" fontWeight="bold">POLYSTYRENE // 92.5%</text>
              </g>
              <g className="delay-300 animate-pulse">
                <rect x="110" y="110" width="15" height="25" fill="none" stroke="#5F634F" strokeWidth="1" />
                <text x="110" y="105" fill="#5F634F" fontSize="5" fontFamily="monospace" fontWeight="bold">PET_FIBER // 89.1%</text>
              </g>

              {/* Crosshair coordinate markers */}
              <line x1="20" y1="100" x2="180" y2="100" stroke="rgba(30, 30, 30, 0.08)" strokeWidth="0.5" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="rgba(30, 30, 30, 0.08)" strokeWidth="0.5" />
            </svg>
            
            <div className="absolute bottom-3 right-3 font-mono text-[7px] text-editorial-olive uppercase">
              [ status: target classified ]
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
                  Hydrax is an AI-powered microplastics scanning solution configured to identify micro-contaminants in aquatic samples. Standard microplastics analysis requires expensive chromatography and manual inspection, preventing continuous monitoring. Hydrax resolves this by loading custom computer vision object detection matrices onto low-cost ESP32-CAM nodes for remote, real-time telemetry analysis.
                </p>
              </div>

              {/* Problem */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  02 // PROBLEM STATEMENT
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Rural water networks lack continuous biological and physical scanning systems. Chemical dyes must be injected, and micro-particles must be categorized based on visual profiles. Doing this on the edge requires low-power, lightweight models that do not experience lag or high thermal output.
                </p>
              </div>

              {/* Approach */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  03 // THE APPROACH
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  We designed a model training process using custom annotated datasets of microplastics. Detections are run through YOLOv8 weights optimized for CPU processing. Detections are parsed through OpenCV filtering matrices, reducing noise from turbidity and organic elements, then sent to a real-time tracking interface.
                </p>
              </div>

              {/* System Architecture */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  04 // SYSTEM PIPELINE
                </h3>
                <div className="p-4 bg-editorial-cream border border-editorial-charcoal/5 rounded font-mono text-[8px] text-editorial-olive leading-relaxed uppercase">
                  Water sample input ──&gt; dye injection ──&gt; ESP32-CAM optical frame capture ──&gt; edge model preprocessing ──&gt; YOLOv8 classification logic ──&gt; remote client output telemetry
                </div>
              </div>

              {/* Contribution */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  05 // MY CONTRIBUTION
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Responsible for dataset preparation, image preprocessing, model training, model evaluation, model testing, and result analysis. Structured the pipeline to send real-time coordinates from ESP32-CAM output streams.
                </p>
              </div>

              {/* Application */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  06 // ENVIRONMENTAL APPLICATION
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Deployed for local environmental monitoring in water channel flows, detecting plastic particles under 5mm and sending alert data logs to regional servers.
                </p>
              </div>

              {/* Achievements */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  07 // ACHIEVEMENT DETAILS
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Honored as the Runner-Up (2nd Place) at the state-level Agentic AI Founders Hackathon, Hack with Uttar Pradesh. Awarded a prize grant of ₹25,000 for practical hardware implementation.
                </p>
              </div>

            </div>

            {/* Sidebar metadata */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded border border-editorial-charcoal/10 bg-editorial-cream/30 flex flex-col gap-5 font-mono text-[10px]">
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">domain</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Environmental AI</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">hardware core</span>
                  <span className="text-editorial-charcoal uppercase font-bold">ESP32-CAM Node</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">core libraries</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Python / YOLOv8 / OpenCV</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">recognition</span>
                  <span className="text-editorial-terracotta uppercase font-bold">₹25,000 cash grant</span>
                </div>
              </div>
            </div>

          </div>

          {/* Related work / Navigation Footer */}
          <div className="flex justify-between items-center border-t border-editorial-charcoal/10 pt-12 mt-8">
            <span className="font-mono text-[8px] text-editorial-graphite/45 uppercase">
              Beginning of Showcase
            </span>
            
            <Link 
              href="/work/apple-orchard"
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
