"use client";

import Navigation from "@/components/sections/Navigation";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";

export default function ExperiencePage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      <main className="flex-grow w-full flex flex-col pt-16 relative z-10">
        <Experience />
      </main>
      <Footer />
    </div>
  );
}
