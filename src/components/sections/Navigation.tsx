"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Magnetic from "../ui/Magnetic";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FileText, Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { num: "01", name: "ABOUT", href: "/about" },
  { num: "02", name: "WORK", href: "/work" },
  { num: "03", name: "EXPERIENCE", href: "/experience" },
  { num: "04", name: "PATENTS", href: "/patents" },
  { num: "05", name: "ACHIEVEMENTS", href: "/achievements" },
  { num: "06", name: "CONTACT", href: "/contact" }
];

export default function Navigation() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Header System HUD */}
      <header className="fixed top-0 left-0 w-full z-50 py-4 px-6 md:px-12 flex justify-between items-center pointer-events-none">
        
        {/* LOGO */}
        <div className="pointer-events-auto">
          <Magnetic>
            <Link 
              href="/"
              className="flex items-center gap-2 px-4 py-2 rounded border border-editorial-charcoal/5 bg-[#FAF8F5]/80 backdrop-blur-md hover:border-editorial-terracotta/35 transition-all duration-300 group shadow-sm"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-editorial-terracotta" />
              <span className="font-mono text-xs font-bold tracking-widest text-[#1E1E1E] group-hover:text-editorial-terracotta transition-colors">
                NAGANANDITA / 01
              </span>
            </Link>
          </Magnetic>
        </div>

        {/* Floating Capsule HUD for Desktop */}
        <nav className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full border border-editorial-charcoal/5 bg-[#FAF8F5]/80 backdrop-blur-md pointer-events-auto shadow-sm relative">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`relative px-4 py-1.5 rounded-full font-mono text-[9px] uppercase tracking-widest transition-colors duration-500 z-10 ${
                  isActive ? "text-[#FAF8F5] font-bold" : "text-editorial-graphite hover:text-editorial-charcoal"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeFloatingTab"
                    className="absolute inset-0 bg-editorial-terracotta rounded-full z-[-1]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className={`opacity-40 mr-1 ${isActive ? "text-white/60" : ""}`}>{item.num}</span>
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Quick Social & Resume Links Panel */}
        <div className="hidden md:flex items-center gap-2.5 pointer-events-auto">
          <Magnetic>
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noreferrer"
              aria-label="GitHub Repository"
              className="p-2 border border-editorial-charcoal/5 bg-[#FAF8F5]/80 backdrop-blur-md rounded hover:border-editorial-terracotta/35 hover:text-editorial-terracotta text-[#1E1E1E] transition-colors shadow-sm"
            >
              <FaGithub size={13} />
            </a>
          </Magnetic>
          <Magnetic>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 border border-editorial-charcoal/5 bg-[#FAF8F5]/80 backdrop-blur-md rounded hover:border-editorial-terracotta/35 hover:text-editorial-terracotta text-[#1E1E1E] transition-colors shadow-sm"
            >
              <FaLinkedin size={13} />
            </a>
          </Magnetic>
          <Magnetic>
            <Link 
              href="/resume"
              className="flex items-center gap-1.5 px-3.5 py-2 border border-editorial-charcoal/10 text-editorial-charcoal font-mono text-[9px] uppercase tracking-widest rounded bg-[#FAF8F5]/80 backdrop-blur-md hover:bg-editorial-terracotta hover:text-white hover:border-editorial-terracotta transition-all duration-300 shadow-sm"
            >
              <FileText size={11} />
              <span>Resume</span>
            </Link>
          </Magnetic>
        </div>

        {/* Hamburger Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden pointer-events-auto p-2.5 rounded-full border border-editorial-charcoal/5 bg-[#FAF8F5]/85 backdrop-blur-md text-[#1E1E1E] hover:border-editorial-terracotta/35 hover:text-editorial-terracotta transition-all shadow-sm"
        >
          {isOpen ? <X size={15} /> : <Menu size={15} />}
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(12px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 w-full h-full bg-[#FAF8F5]/98 z-40 flex flex-col items-center justify-center p-8 md:hidden text-editorial-charcoal"
          >
            <div className="flex flex-col gap-6 w-full max-w-xs items-center text-center">
              <span className="font-mono text-[10px] uppercase tracking-widest text-editorial-graphite border-b border-editorial-charcoal/5 pb-2 w-full block">
                Navigation Nodes
              </span>
              
              {NAV_ITEMS.map((item, idx) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                return (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`font-mono text-sm tracking-widest transition-colors ${
                        isActive ? "text-editorial-terracotta font-bold" : "text-editorial-charcoal hover:text-editorial-terracotta"
                      }`}
                    >
                      <span className="opacity-30 text-xs mr-2">{item.num}</span>
                      {item.name}
                    </Link>
                  </motion.div>
                );
              })}

              <div className="flex gap-4 items-center mt-6 w-full justify-center border-t border-editorial-charcoal/5 pt-6">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="GitHub Repository"
                  className="p-3 border border-editorial-charcoal/10 rounded-full text-editorial-charcoal hover:text-editorial-terracotta hover:border-editorial-terracotta"
                >
                  <FaGithub size={15} />
                </a>
                <a 
                  href="https://linkedin.com" 
                  target="_blank" 
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  className="p-3 border border-editorial-charcoal/10 rounded-full text-editorial-charcoal hover:text-editorial-terracotta hover:border-editorial-terracotta"
                >
                  <FaLinkedin size={15} />
                </a>
                <Link 
                  href="/resume"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-1.5 px-4 py-2.5 border border-editorial-terracotta text-editorial-terracotta rounded-full font-mono text-[9px] uppercase tracking-widest hover:bg-editorial-terracotta hover:text-white transition-all"
                >
                  <FileText size={11} />
                  <span>Resume</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
