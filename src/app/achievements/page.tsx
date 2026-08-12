"use client";

import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import Image from "next/image";
import { Award, Trophy, Milestone } from "lucide-react";

export default function AchievementsPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      
      <main className="flex-grow w-full pt-32 pb-24 relative z-10 px-6 md:px-12 text-editorial-charcoal">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          {/* Page Heading */}
          <div className="flex flex-col gap-4 border-b border-editorial-charcoal/10 pb-8">
            <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 06 // SYSTEM_ACHIEVEMENTS ]</span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight uppercase leading-none">
              Honors & <span className="font-serif italic text-editorial-terracotta">Awards</span>
            </h1>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-xl">
              Competitive national engineering hackathons results tallying hardware models and deep learning systems performance.
            </p>
          </div>

          {/* Big Honor Stats Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch">
            
            {/* Stat Box */}
            <div className="md:col-span-5 p-8 border border-editorial-charcoal/10 bg-editorial-cream/25 rounded flex flex-col justify-center items-start gap-4">
              <span className="font-mono text-[8px] text-editorial-graphite/40 uppercase font-bold tracking-widest">
                PRIZE GRANTS ACCRUED
              </span>
              <div className="text-5xl font-serif font-bold text-editorial-terracotta tracking-tight">
                ₹1,00,000
              </div>
              <p className="text-editorial-graphite text-[10px] font-mono leading-relaxed uppercase">
                Cumulative cash awards granted from state and national level final evaluations.
              </p>
            </div>

            {/* Stage Ceremony Visualizer */}
            <div className="md:col-span-7 relative border border-editorial-charcoal/10 p-1.5 bg-[#FAF8F5] rounded-sm">
              <div className="relative w-full h-56 md:h-full min-h-[200px] overflow-hidden">
                <Image 
                  src="/assets/hackathon.jpg" 
                  alt="Naganandita Arumugam holding a winning check on stage with her team at Hack with Uttar Pradesh"
                  fill
                  sizes="500px"
                  className="object-cover saturate-50 hover:saturate-100 transition-all duration-700"
                />
              </div>
              <div className="absolute top-4 left-4 bg-editorial-charcoal/95 border border-white/10 px-3 py-1 font-mono text-[7px] text-editorial-softWhite uppercase">
                Hack with Uttar Pradesh stage // 2025
              </div>
            </div>

          </div>

          {/* Awards Stack */}
          <div className="flex flex-col gap-6 mt-6">
            
            {/* Award 1 */}
            <div className="p-8 border border-editorial-charcoal/10 bg-editorial-cream/20 hover:border-editorial-terracotta/30 transition-all rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
              <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                AWARD_01 // AGRI_TECH
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 text-editorial-olive">
                  <Trophy size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-editorial-charcoal uppercase leading-tight">
                    Winner — Smart India Hackathon 2024
                  </h3>
                  <span className="font-mono text-[8.5px] text-editorial-olive tracking-wider uppercase block mt-1.5 font-bold">
                    NATIONAL LEVEL HACKATHON // HARDWARE EDITION
                  </span>
                </div>
              </div>

              <div className="text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-editorial-terracotta pl-4 md:pl-0 md:pr-4">
                <div className="text-2xl font-mono font-bold text-editorial-charcoal">₹50,000</div>
                <span className="font-mono text-[7px] text-editorial-graphite/40 uppercase block mt-0.5">Cash Grant Granted</span>
              </div>
            </div>

            {/* Award 2 */}
            <div className="p-8 border border-editorial-charcoal/10 bg-editorial-cream/20 hover:border-editorial-terracotta/30 transition-all rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
              <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                AWARD_02 // AI_FUSION
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 text-editorial-terracotta">
                  <Award size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-editorial-charcoal uppercase leading-tight">
                    Runner-Up — Hack with Uttar Pradesh
                  </h3>
                  <span className="font-mono text-[8.5px] text-editorial-olive tracking-wider uppercase block mt-1.5 font-bold">
                    AGENTIC AI FOUNDERS HACKATHON // 2ND PLACE
                  </span>
                </div>
              </div>

              <div className="text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-editorial-terracotta pl-4 md:pl-0 md:pr-4">
                <div className="text-2xl font-mono font-bold text-editorial-charcoal">₹25,000</div>
                <span className="font-mono text-[7px] text-editorial-graphite/40 uppercase block mt-0.5">Cash Grant Granted</span>
              </div>
            </div>

            {/* Award 3 */}
            <div className="p-8 border border-editorial-charcoal/10 bg-editorial-cream/20 hover:border-editorial-terracotta/30 transition-all rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative">
              <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                AWARD_03 // ENVIRONMENT
              </div>

              <div className="flex items-center gap-4">
                <div className="p-3 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 text-editorial-graphite">
                  <Milestone size={18} />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-editorial-charcoal uppercase leading-tight">
                    Second Prize — KGiSL National Hackathon
                  </h3>
                  <span className="font-mono text-[8.5px] text-editorial-olive tracking-wider uppercase block mt-1.5 font-bold">
                    NATIONAL INNOVATION HACKATHON
                  </span>
                </div>
              </div>

              <div className="text-left md:text-right border-l-2 md:border-l-0 md:border-r-2 border-editorial-terracotta pl-4 md:pl-0 md:pr-4">
                <div className="text-2xl font-mono font-bold text-editorial-charcoal">₹25,000</div>
                <span className="font-mono text-[7px] text-editorial-graphite/40 uppercase block mt-0.5">Cash Grant Granted</span>
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
