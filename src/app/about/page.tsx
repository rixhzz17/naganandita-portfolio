"use client";

import Navigation from "@/components/sections/Navigation";
import About from "@/components/sections/About";
import Footer from "@/components/sections/Footer";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      <main className="flex-grow w-full flex flex-col pt-16 relative z-10">
        <About />
      </main>
      <Footer />
    </div>
  );
}
