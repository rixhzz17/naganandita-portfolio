"use client";

import Link from "next/link";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { ArrowLeft, ArrowRight, HeartPulse, Activity } from "lucide-react";

export default function HealthDiagnosticChamberPage() {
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
              03 // PROJECT_CASE_STUDY
            </span>
            <h1 className="text-3xl md:text-5xl font-serif tracking-tight text-editorial-charcoal uppercase leading-none">
              AI-Powered Health Diagnostic Chamber
            </h1>
            <span className="font-mono text-[10px] text-editorial-graphite tracking-widest uppercase border border-editorial-charcoal/20 px-3 py-1 rounded bg-editorial-cream self-start">
              Selected — L&T Techgium Competition Finalists
            </span>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl mt-2">
              A software–hardware integrated triage scanner for automated health monitoring. Orchestrates multi-sensor data acquisition, telemetry preprocessing, and real-time intelligent screening workflows.
            </p>
            
            {/* Metadata badges */}
            <div className="flex flex-wrap gap-2 pt-2">
              {["Sensor Acquisition", "Data Preprocessing", "AI Diagnostics", "Hardware Integration", "Real-Time Telemetry"].map((tag) => (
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
            <div className="absolute top-4 left-4 font-mono text-[8px] text-editorial-graphite uppercase font-bold">
              🩺 Multi-Sensor Diagnostic Telemetry Bus
            </div>

            <svg className="w-full h-full max-w-sm" viewBox="0 0 200 200">
              {/* Mannequin diagram */}
              <circle cx="100" cy="55" r="14" fill="none" stroke="rgba(30, 30, 30, 0.1)" strokeWidth="1" />
              <path d="M 80 90 L 120 90 L 125 150 L 75 150 Z" fill="none" stroke="rgba(30, 30, 30, 0.1)" strokeWidth="1" />
              
              {/* Sensor Node Markers */}
              <g className="animate-pulse">
                <circle cx="100" cy="55" r="3" fill="#C25D42" />
                <line x1="100" y1="55" x2="140" y2="40" stroke="#C25D42" strokeWidth="0.5" strokeDasharray="2" />
                <text x="144" y="42" fill="#C25D42" fontSize="5.5" fontFamily="monospace" fontWeight="bold">TEMP // SCAN</text>
              </g>

              <g className="delay-200 animate-pulse">
                <circle cx="100" cy="95" r="3" fill="#5F634F" />
                <line x1="100" y1="95" x2="60" y2="95" stroke="#5F634F" strokeWidth="0.5" strokeDasharray="2" />
                <text x="28" y="97" fill="#5F634F" fontSize="5.5" fontFamily="monospace" fontWeight="bold">PULSE // SENSOR</text>
              </g>

              <g className="delay-400 animate-pulse">
                <circle cx="100" cy="130" r="3" fill="#5A5A5A" />
                <line x1="100" y1="130" x2="140" y2="130" stroke="#5A5A5A" strokeWidth="0.5" strokeDasharray="2" />
                <text x="144" y="132" fill="#5A5A5A" fontSize="5.5" fontFamily="monospace" fontWeight="bold">WEIGHT // GRID</text>
              </g>
            </svg>
            
            <div className="absolute bottom-3 right-3 font-mono text-[7px] text-editorial-olive uppercase">
              [ diagnostic loop: compilation online ]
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
                  The Health Diagnostic Chamber is an integrated software-hardware platform developed to support initial health screening. Combining multi-sensor inputs into a central processor, it automates sensor-data acquisition, data preprocessing, and performs real-time intelligent screening logic.
                </p>
              </div>

              {/* Problem */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  02 // PROBLEM STATEMENT
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Triage areas in medical centers experience slow patient flows, introducing unnecessary wait-time bottlenecks and exposure. Standard contactless vitals checks are often manual, scattered across multiple devices, and fail to log records.
                </p>
              </div>

              {/* Approach */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  03 // THE APPROACH
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  We built a physical walkthrough diagnostic chamber containing multiple embedded sensors. Telemetry streams (temperature, heart rate, weight indexes) are logged simultaneously. Raw sensor values are preprocessed on local microcontrollers and compiled into screening matrices.
                </p>
              </div>

              {/* System Architecture */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  04 // SYSTEM PIPELINE
                </h3>
                <div className="p-4 bg-editorial-cream border border-editorial-charcoal/5 rounded font-mono text-[8px] text-editorial-olive leading-relaxed uppercase">
                  Contactless body sensors ──&gt; local firmware telemetry preprocessing ──&gt; multi-channel serial integration ──&gt; compiler screening classification ──&gt; dashboard interface
                </div>
              </div>

              {/* Contribution */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  05 // MY CONTRIBUTION
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Worked on software-hardware integration pipelines. Developed sensor data acquisition scripts, telemetry preprocessing logic, and real-time data handling. Structured the physical component connectivity layout.
                </p>
              </div>

              {/* Application */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  06 // TECHNICAL LIMITS & DISCLAIMER
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  The system serves as an initial screening and automated sorting utility. No direct medical claims or diagnostic clinical accuracies are declared, and all calculations are optimized for initial triage indicators.
                </p>
              </div>

              {/* Achievements */}
              <div className="flex flex-col gap-2">
                <h3 className="font-mono text-[9px] text-editorial-olive font-bold tracking-widest uppercase">
                  07 // RECOGNITION
                </h3>
                <p className="text-editorial-graphite font-light leading-relaxed">
                  Selected for presentation in the final evaluation stages of the national L&T Techgium engineering design competition.
                </p>
              </div>

            </div>

            {/* Sidebar metadata */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <div className="p-6 rounded border border-editorial-charcoal/10 bg-editorial-cream/30 flex flex-col gap-5 font-mono text-[10px]">
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">domain</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Healthcare IoT / Embed</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">sensors</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Multi-biometric metrics</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">integration</span>
                  <span className="text-editorial-charcoal uppercase font-bold">Hardware-Software Bus</span>
                </div>
                <div>
                  <span className="text-editorial-graphite/40 block text-[7.5px] uppercase font-bold">competition</span>
                  <span className="text-editorial-charcoal uppercase font-bold">L&T Techgium Finalist</span>
                </div>
              </div>
            </div>

          </div>

          {/* Related work / Navigation Footer */}
          <div className="flex justify-between items-center border-t border-editorial-charcoal/10 pt-12 mt-8">
            <Link 
              href="/work/apple-orchard"
              className="inline-flex items-center gap-2 font-mono text-[9px] text-editorial-terracotta uppercase tracking-widest hover:text-editorial-charcoal transition-colors group font-bold"
            >
              <ArrowLeft size={10} className="transform group-hover:-translate-x-1 transition-transform" />
              <span>Examine Previous Project</span>
            </Link>
            
            <span className="font-mono text-[8px] text-editorial-graphite/45 uppercase font-bold">
              End of Showcase
            </span>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
