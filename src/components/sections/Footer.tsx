"use client";

import { ArrowUp } from "lucide-react";
import Magnetic from "../ui/Magnetic";

export default function Footer() {
  const scrollToTop = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="relative py-12 border-t border-editorial-charcoal/10 bg-[#FAF8F5] font-mono text-[9px] text-editorial-graphite tracking-widest uppercase z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left: Branding & Role */}
        <div className="flex flex-col gap-1.5 text-center md:text-left">
          <span className="font-bold text-editorial-charcoal">NAGANANDITA ARUMUGAM</span>
          <span className="text-[7.5px] text-editorial-terracotta font-bold">ELECTRONICS & COMMUNICATION ENGINEERING</span>
          <span className="text-[7px] text-editorial-graphite/40">DINDIGUL, TAMIL NADU, INDIA</span>
        </div>

        {/* Center: Social links */}
        <div className="flex items-center gap-6 justify-center text-editorial-charcoal">
          <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-editorial-terracotta transition-colors">
            GITHUB
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-editorial-terracotta transition-colors">
            LINKEDIN
          </a>
          <a href="mailto:nagananditaarumugam@gmail.com" className="hover:text-editorial-terracotta transition-colors font-bold">
            EMAIL
          </a>
        </div>

        {/* Right: Technical Metadata & Back to top */}
        <div className="flex items-center gap-6 justify-end">
          <div className="flex flex-col gap-1 text-right text-[7px] text-editorial-graphite/40 hidden sm:flex">
            <span>SYS_REF: ENG_PORTFOLIO_V1.0</span>
            <span>BUILD: COMPLETED_2026</span>
          </div>
          
          <Magnetic>
            <button
              onClick={scrollToTop}
              className="p-3 border border-editorial-charcoal/10 hover:border-editorial-terracotta text-editorial-graphite hover:text-editorial-terracotta rounded bg-editorial-cream/30 transition-all flex items-center justify-center"
              aria-label="Back to Top"
            >
              <ArrowUp size={12} className="text-editorial-terracotta" />
            </button>
          </Magnetic>
        </div>

      </div>
    </footer>
  );
}
