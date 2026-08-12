"use client";

import Navigation from "@/components/sections/Navigation";
import Projects from "@/components/sections/Projects";
import Footer from "@/components/sections/Footer";

export default function WorkPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      <main className="flex-grow w-full flex flex-col pt-16 relative z-10">
        <Projects />
      </main>
      <Footer />
    </div>
  );
}
