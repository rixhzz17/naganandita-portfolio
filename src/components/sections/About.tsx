"use client";

import { useRef, useEffect } from "react";
import { Cpu, Terminal, ShieldCheck } from "lucide-react";
import Image from "next/image";

export default function About() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Animate a custom digital-physical data stream wave in the canvas using editorial palette
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    let offset = 0;
    const draw = () => {
      // Warm ivory background blending
      ctx.fillStyle = "rgba(250, 248, 245, 0.2)";
      ctx.fillRect(0, 0, width, height);

      // Fine grid lines
      ctx.strokeStyle = "rgba(30, 30, 30, 0.02)";
      ctx.lineWidth = 1;
      const gridSize = 20;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.lineWidth = 1.2;
      
      // Wave 1: Terracotta (#C25D42)
      ctx.strokeStyle = "rgba(194, 93, 66, 0.3)";
      ctx.beginPath();
      for (let i = 0; i < width; i++) {
        const y = height / 2 + Math.sin(i * 0.01 + offset) * 25 * Math.sin(i * 0.002);
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      // Wave 2: Muted Olive (#5F634F)
      ctx.strokeStyle = "rgba(95, 99, 79, 0.2)";
      ctx.beginPath();
      for (let i = 0; i < width; i++) {
        const y = height / 2 + Math.cos(i * 0.012 - offset) * 18 * Math.sin(i * 0.002);
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      }
      ctx.stroke();

      // Small charcoal data node flowing
      const nodeX = (offset * 80) % width;
      const nodeY = height / 2 + Math.sin(nodeX * 0.01 + offset) * 25 * Math.sin(nodeX * 0.002);
      ctx.fillStyle = "#1E1E1E";
      ctx.beginPath();
      ctx.arc(nodeX, nodeY, 2.5, 0, Math.PI * 2);
      ctx.fill();

      offset += 0.015;
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <section 
      id="about" 
      className="relative py-24 md:py-36 overflow-hidden bg-[#FAF8F5] blueprint-grid"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 text-editorial-charcoal">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-16 md:mb-24">
          <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 01 // ARCHITECTURE_NARRATIVE ]</span>
          <div className="flex-grow h-[1px] bg-gradient-to-r from-editorial-charcoal/10 to-transparent" />
        </div>

        {/* Editorial Story Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Biography Statement & Wave Canvas */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <h2 className="text-3xl md:text-5xl font-serif tracking-tight text-editorial-charcoal leading-tight uppercase">
              I build intelligent systems that connect <span className="text-editorial-terracotta font-serif">AI</span>, software, and physical hardware.
            </h2>
            
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-2xl">
              Electronics and Communication Engineering undergraduate at PSNA College of Engineering and Technology. Specialized in AI, Machine Learning, Deep Learning, Computer Vision, and IoT integrations. My work focuses on constructing functional, real-world nodes combining microcontrollers, data preprocessing, and edge computer vision detection models.
            </p>

            {/* Custom real-time signal canvas */}
            <div className="relative w-full h-[180px] rounded border border-editorial-charcoal/10 bg-editorial-cream/20 overflow-hidden flex flex-col justify-between p-4 group">
              <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-editorial-terracotta/40" />
              <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-editorial-terracotta/40" />
              
              <span className="font-mono text-[8px] text-editorial-terracotta tracking-widest uppercase relative z-10 flex items-center gap-1.5">
                REALTIME_FLOW // SIGNAL_INTEGRATION_BUS
              </span>

              <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

              <span className="font-mono text-[8px] text-editorial-graphite tracking-widest uppercase relative z-10 self-end">
                LATENCY: PURE // COMPILER: ACTIVE
              </span>
            </div>
          </div>

          {/* Right Column: Diagnostic Portrait, Pillars & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            
            <div className="p-6 rounded border border-editorial-charcoal/10 bg-editorial-cream/35 flex flex-col gap-6 relative">
              <div className="absolute top-0 right-0 w-16 h-[1px] bg-gradient-to-r from-transparent to-editorial-terracotta/40" />
              <div className="absolute bottom-0 left-0 w-16 h-[1px] bg-gradient-to-l from-transparent to-editorial-terracotta/40" />

              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded overflow-hidden border border-editorial-charcoal/10 bg-[#FAF8F5]">
                  <Image
                    src="/assets/profile.jpg"
                    alt="Naganandita Arumugam profile"
                    fill
                    sizes="64px"
                    className="object-cover saturate-50"
                  />
                </div>
                <div>
                  <h4 className="font-mono text-xs font-bold text-editorial-charcoal tracking-widest uppercase leading-none">
                    Naganandita A.
                  </h4>
                  <span className="font-mono text-[8px] text-editorial-olive tracking-widest uppercase mt-1.5 block">
                    ECE Undergraduate
                  </span>
                </div>
              </div>

              {/* Pillars list */}
              <div className="flex flex-col gap-4 font-mono text-[9px] uppercase tracking-widest">
                
                <div className="flex items-start gap-3.5 border-t border-editorial-charcoal/5 pt-4">
                  <Cpu size={14} className="text-editorial-terracotta mt-0.5" />
                  <div>
                    <span className="text-[#1E1E1E] block font-bold">AI & Machine Learning</span>
                    <span className="text-editorial-graphite text-[7.5px] font-light leading-normal block mt-1">
                      Deep Learning, TensorFlow, CNN model training and evaluation, optimized data preprocessing.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-editorial-charcoal/5 pt-4">
                  <Terminal size={14} className="text-editorial-olive mt-0.5" />
                  <div>
                    <span className="text-[#1E1E1E] block font-bold">Computer Vision</span>
                    <span className="text-editorial-graphite text-[7.5px] font-light leading-normal block mt-1">
                      YOLOv8 target detection configurations, OpenCV image classification loops.
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 border-t border-editorial-charcoal/5 pt-4">
                  <ShieldCheck size={14} className="text-editorial-graphite mt-0.5" />
                  <div>
                    <span className="text-[#1E1E1E] block font-bold">Embedded / IoT</span>
                    <span className="text-editorial-graphite text-[7.5px] font-light leading-normal block mt-1">
                      ESP32-CAM nodes, sensors configurations, and hardware-software system integration.
                    </span>
                  </div>
                </div>

              </div>

            </div>

            {/* Stats widgets */}
            <div className="grid grid-cols-2 gap-4 font-mono">
              <div className="p-4 border border-editorial-charcoal/10 bg-editorial-cream/20 rounded">
                <span className="text-2xl font-serif font-bold text-editorial-terracotta block tracking-tighter">02</span>
                <span className="text-[8px] text-editorial-graphite tracking-widest uppercase block mt-1 font-bold">
                  Patents Filed
                </span>
              </div>
              <div className="p-4 border border-editorial-charcoal/10 bg-editorial-cream/20 rounded">
                <span className="text-2xl font-serif font-bold text-editorial-olive block tracking-tighter">₹1.0L</span>
                <span className="text-[8px] text-editorial-graphite tracking-widest uppercase block mt-1 font-bold">
                  Prize Money won
                </span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
