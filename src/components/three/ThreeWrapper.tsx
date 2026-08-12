"use client";

import dynamic from "next/dynamic";

const DynamicParticleCore = dynamic(() => import("./ParticleCore"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full min-h-[400px] md:min-h-[500px] lg:min-h-[650px] flex items-center justify-center select-none pointer-events-none">
      <div className="relative w-24 h-24 flex items-center justify-center">
        {/* Editorial terracotta loader ring */}
        <div className="absolute inset-0 rounded-full border border-t-editorial-terracotta border-editorial-olive/10 animate-spin" />
        <span className="text-[9px] uppercase font-mono tracking-widest text-editorial-graphite animate-pulse">
          SYS Core
        </span>
      </div>
    </div>
  ),
});

export default function ThreeWrapper() {
  return (
    <div className="relative w-full h-full z-10">
      <DynamicParticleCore />
    </div>
  );
}
