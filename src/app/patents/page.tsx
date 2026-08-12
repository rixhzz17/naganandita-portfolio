"use client";

import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { Scale } from "lucide-react";

export default function PatentsPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      
      <main className="flex-grow w-full pt-32 pb-24 relative z-10 px-6 md:px-12 text-editorial-charcoal">
        <div className="max-w-4xl mx-auto flex flex-col gap-12">
          
          {/* Page Heading */}
          <div className="flex flex-col gap-4 border-b border-editorial-charcoal/10 pb-8">
            <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 05 // INTELLECTUAL_PROPERTIES ]</span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight uppercase leading-none">
              Intellectual <span className="font-serif italic text-editorial-terracotta">Patents</span>
            </h1>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-xl">
              Official records of utility patent applications documenting custom sensor configurations and computer vision tracking logic.
            </p>
          </div>

          {/* Patents Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-4">
            
            {/* Patent 1 */}
            <div className="p-8 border border-editorial-charcoal/10 bg-editorial-cream/25 hover:border-editorial-terracotta/30 transition-all rounded-sm flex flex-col gap-5 relative">
              <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                IPR // REF_AGRI_01
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 text-editorial-olive">
                  <Scale size={16} />
                </div>
                <div>
                  <span className="font-mono text-[8px] text-editorial-olive uppercase tracking-wider block font-bold">
                    OFFICIAL APPLICATION FILED
                  </span>
                  <span className="font-mono text-[7.5px] text-editorial-graphite/40 uppercase block">
                    Utility Patent
                  </span>
                </div>
              </div>

              <h2 className="text-xl font-serif text-editorial-charcoal uppercase leading-snug">
                Precision Apple Orchard Management using IoT & Drone Technology
              </h2>
              
              <p className="text-editorial-graphite text-xs font-light leading-relaxed border-t border-editorial-charcoal/5 pt-4">
                Filed a patent for an IoT and drone-based system enabling real-time crop monitoring, automatic disease detection, Apple counting, and data-driven agricultural decision making.
              </p>
            </div>

            {/* Patent 2 */}
            <div className="p-8 border border-editorial-charcoal/10 bg-editorial-cream/25 hover:border-editorial-terracotta/30 transition-all rounded-sm flex flex-col gap-5 relative">
              <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
                IPR // REF_ENV_02
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded bg-[#FAF8F5] border border-editorial-charcoal/5 text-editorial-terracotta">
                  <Scale size={16} />
                </div>
                <div>
                  <span className="font-mono text-[8px] text-editorial-terracotta uppercase tracking-wider block font-bold">
                    OFFICIAL APPLICATION FILED
                  </span>
                  <span className="font-mono text-[7.5px] text-editorial-graphite/40 uppercase block">
                    Utility Patent
                  </span>
                </div>
              </div>

              <h2 className="text-xl font-serif text-editorial-charcoal uppercase leading-snug">
                IoT-Based Microplastics Detection System
              </h2>
              
              <p className="text-editorial-graphite text-xs font-light leading-relaxed border-t border-editorial-charcoal/5 pt-4">
                Filed a patent for an embedded AI-assisted solution utilizing microscopic imaging analytics for microplastic detection and water-quality monitoring.
              </p>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
