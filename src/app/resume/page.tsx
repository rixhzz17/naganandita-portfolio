"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { ArrowLeft, FileText, Download, CheckCircle2 } from "lucide-react";

export default function ResumePage() {
  const [pdfExists, setPdfExists] = useState(false);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    // Check if the resume PDF is actually present in the public assets folder
    const checkResumeExists = async () => {
      try {
        const response = await fetch("/assets/resume/Naganandita_Arumugam_Resume.pdf", { method: "HEAD" });
        if (response.ok) {
          setPdfExists(true);
        } else {
          setPdfExists(false);
        }
      } catch {
        setPdfExists(false);
      } finally {
        setChecking(false);
      }
    };

    checkResumeExists();
  }, []);

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      
      <main className="flex-grow w-full pt-32 pb-24 relative z-10 px-6 md:px-12 text-editorial-charcoal">
        <div className="max-w-3xl mx-auto flex flex-col gap-12">
          
          {/* Back button */}
          <div>
            <Link 
              href="/" 
              className="inline-flex items-center gap-2 font-mono text-[9px] text-editorial-terracotta uppercase tracking-widest hover:text-editorial-charcoal transition-colors font-bold"
            >
              <ArrowLeft size={10} />
              <span>Return Home</span>
            </Link>
          </div>

          {/* Heading */}
          <div className="flex flex-col gap-4 border-b border-editorial-charcoal/10 pb-8">
            <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 08 // CREDENTIAL_LOGS ]</span>
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight uppercase leading-none">
              Professional <span className="font-serif italic text-editorial-terracotta">Resume</span>
            </h1>
            <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-xl">
              Verification files and summary transcripts. If you place a file at <code className="text-editorial-terracotta text-[10px] font-bold">public/assets/resume/Naganandita_Arumugam_Resume.pdf</code>, the download button will activate.
            </p>
          </div>

          {/* Verification Box / Action Button */}
          <div className="p-8 rounded border border-editorial-charcoal/10 bg-editorial-cream/25 flex flex-col items-center justify-center text-center gap-6">
            <div className="w-16 h-16 rounded-full bg-editorial-cream border border-editorial-charcoal/10 flex items-center justify-center text-editorial-terracotta shadow-sm">
              <FileText size={28} />
            </div>

            {checking ? (
              <span className="font-mono text-[9px] uppercase tracking-widest text-editorial-graphite/60 animate-pulse font-bold">
                Verifying document availability...
              </span>
            ) : pdfExists ? (
              <div className="flex flex-col gap-4 items-center">
                <span className="font-mono text-xs text-editorial-olive uppercase tracking-wider flex items-center gap-1.5 font-bold">
                  <CheckCircle2 size={12} /> Document Stream Online
                </span>
                <p className="text-editorial-graphite text-xs font-light max-w-md">
                  Naganandita&apos;s verified resume document has been successfully detected. You may download the PDF transmission file below.
                </p>
                <a 
                  href="/assets/resume/Naganandita_Arumugam_Resume.pdf" 
                  download="Naganandita_Arumugam_Resume.pdf"
                  className="px-6 py-2.5 bg-editorial-terracotta text-white font-mono text-[9px] uppercase tracking-widest hover:bg-editorial-charcoal transition-colors flex items-center gap-2 rounded-sm shadow-sm font-bold"
                >
                  <Download size={10} />
                  <span>Download Resume PDF</span>
                </a>
              </div>
            ) : (
              <div className="flex flex-col gap-3 items-center">
                <span className="font-mono text-[9px] text-editorial-graphite/40 uppercase tracking-wider font-bold">
                  ⚠️ PDF Stream Offline
                </span>
                <p className="text-editorial-graphite text-xs font-light max-w-md">
                  No custom PDF file found at <code className="text-editorial-olive bg-editorial-cream px-1.5 py-0.5 rounded text-[10px]">public/assets/resume/Naganandita_Arumugam_Resume.pdf</code>. A download button is unavailable.
                </p>
                <span className="font-mono text-[8px] text-editorial-terracotta uppercase font-bold">
                  (Below is the verified digital log representation of the credentials)
                </span>
              </div>
            )}
          </div>

          {/* Structured Text representation */}
          <div className="flex flex-col gap-8 border-t border-editorial-charcoal/10 pt-12">
            <h2 className="font-mono text-[9.5px] text-editorial-terracotta tracking-widest uppercase mb-4 font-bold">
              VERIFIED PORTFOLIO TRANSCRIPT
            </h2>

            {/* Grid layout for resume details */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-xs">
              <div className="md:col-span-4 flex flex-col gap-3.5 font-mono border-r border-editorial-charcoal/5 pr-4">
                <div>
                  <span className="text-[7.5px] text-editorial-graphite/50 uppercase font-bold block mb-1">Identity Coordinates</span>
                  <span className="text-editorial-charcoal font-bold text-[10px] block">Naganandita Arumugam</span>
                  <span className="text-editorial-graphite leading-relaxed block mt-1">Electronics & Communication Engineering Undergraduate</span>
                  <span className="text-editorial-graphite block">Dindigul, Tamil Nadu, India</span>
                </div>
                <div>
                  <span className="text-[7.5px] text-editorial-graphite/50 uppercase font-bold block mb-1">Communication channels</span>
                  <span className="text-editorial-charcoal block">7871588888</span>
                  <span className="text-editorial-charcoal block">nagananditaarumugam@gmail.com</span>
                </div>
              </div>

              <div className="md:col-span-8 flex flex-col gap-8">
                <div>
                  <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase font-bold block mb-3">Education</span>
                  <div className="font-mono flex flex-col gap-4">
                    <div>
                      <span className="text-editorial-charcoal font-bold block uppercase leading-snug">B.E. Electronics and Communication Engineering</span>
                      <span className="text-editorial-olive block font-bold">PSNA College of Engineering and Technology // 2023 - 2027</span>
                      <span className="text-editorial-graphite block mt-0.5">CGPA: 7.8</span>
                    </div>
                    <div className="border-t border-editorial-charcoal/5 pt-3">
                      <span className="text-editorial-charcoal font-bold block uppercase leading-snug">Higher Secondary — Class XII</span>
                      <span className="text-editorial-olive block font-bold">St. Joseph’s Matric Higher Secondary School, Dindigul // 2022 - 2023</span>
                      <span className="text-editorial-graphite block mt-0.5">Score: 76.5%</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-editorial-charcoal/5 pt-6">
                  <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase font-bold block mb-3">Experience</span>
                  <div className="font-mono flex flex-col gap-4">
                    <div>
                      <span className="text-editorial-charcoal font-bold block uppercase leading-snug">Intern — PCB Assembly using SMT Technology</span>
                      <span className="text-editorial-olive block font-bold">TVS Sensing Solution // June - July 2026</span>
                    </div>
                    <div className="border-t border-editorial-charcoal/5 pt-3">
                      <span className="text-editorial-charcoal font-bold block uppercase leading-snug">Embedded Systems & IoT Intern</span>
                      <span className="text-editorial-olive block font-bold">Gateway Software Solutions // June - July 2025</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-editorial-charcoal/5 pt-6">
                  <span className="font-mono text-[8px] text-editorial-graphite/50 uppercase font-bold block mb-3">Technical Skills</span>
                  <div className="grid grid-cols-2 gap-4 font-mono text-[9px] uppercase leading-relaxed text-editorial-graphite">
                    <div>
                      <span className="text-editorial-charcoal font-bold block mb-1">Programming</span>
                      <span>Python, Java, C</span>
                    </div>
                    <div>
                      <span className="text-editorial-charcoal font-bold block mb-1">Machine Learning</span>
                      <span>Deep Learning, TensorFlow, CNN, Preprocessing</span>
                    </div>
                    <div className="border-t border-editorial-charcoal/5 pt-2 mt-2">
                      <span className="text-editorial-charcoal font-bold block mb-1">Computer Vision</span>
                      <span>YOLOv8, OpenCV, Image Analysis, Detection</span>
                    </div>
                    <div className="border-t border-editorial-charcoal/5 pt-2 mt-2">
                      <span className="text-editorial-charcoal font-bold block mb-1">Hardware / IoT</span>
                      <span>ESP32-CAM, Raspberry Pi, Sensor Interfacing, PCB assembly</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
