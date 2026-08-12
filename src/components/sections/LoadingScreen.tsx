"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOADING_STEPS = [
  "INITIALIZING ARCHITECTURAL CORES...",
  "MAPPING REAL-TIME SENSOR BUS...",
  "LOADING YOLOv8 VISION MODEL PIPELINES...",
  "ESTABLISHING EMBEDDED INTERFACES...",
  "COMPILING PORTFOLIO ARCHIVES...",
  "COMPILE COMPLETED"
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [stepText, setStepText] = useState(LOADING_STEPS[0]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      const increment = Math.floor(Math.random() * 8) + 2;
      currentProgress = Math.min(100, currentProgress + increment);
      setProgress(currentProgress);

      const stepIdx = Math.min(
        LOADING_STEPS.length - 1,
        Math.floor((currentProgress / 100) * LOADING_STEPS.length)
      );
      setStepText(LOADING_STEPS[stepIdx]);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          document.body.style.overflow = "";
          onComplete();
        }, 500);
      }
    }, 30);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ 
        clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)",
        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] }
      }}
      className="fixed inset-0 w-full h-full bg-[#FAF8F5] z-[99999] flex flex-col justify-between p-8 md:p-12 select-none"
    >
      <div className="flex justify-between items-center w-full font-mono text-[9px] md:text-xs text-editorial-graphite/40">
        <div>CORE BOOT SEQUENCE // INITIALIZING</div>
        <div className="animate-pulse">ENG_V1.0</div>
      </div>

      <div className="flex flex-col items-center justify-center flex-1">
        <div className="relative w-36 h-36 md:w-40 md:h-40 flex items-center justify-center mb-6">
          <div className="absolute inset-0 rounded-full border border-editorial-olive/10 scale-110" />
          <div className="absolute inset-2 rounded-full border border-dashed border-editorial-terracotta/20 animate-[spin_10s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-editorial-charcoal/5" />
          <div className="absolute inset-4 rounded-full border-t border-t-editorial-terracotta border-transparent animate-spin" />
          
          <div className="text-3xl md:text-4xl font-serif font-bold text-editorial-charcoal">
            {progress.toString().padStart(2, "0")}%
          </div>
        </div>

        <div className="h-6 overflow-hidden flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={stepText}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-[10px] font-mono tracking-widest text-editorial-olive uppercase font-bold text-center"
            >
              {stepText}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="flex justify-between items-end w-full font-mono text-[9px] md:text-[10px] text-editorial-graphite/30 border-t border-editorial-charcoal/5 pt-4">
        <div>SUBJECT: NAGANANDITA ARUMUGAM</div>
        <div>REGION: TAMIL NADU // INDIA</div>
      </div>
    </motion.div>
  );
}
