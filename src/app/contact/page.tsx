"use client";

import { useState } from "react";
import Navigation from "@/components/sections/Navigation";
import Footer from "@/components/sections/Footer";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { FaLinkedin, FaGithub } from "react-icons/fa";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !subject || !message) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message })
      });

      const data = await response.json();

      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        setStatus("error");
        setErrorMessage(data.error || "Failed to transmit message.");
      }
    } catch {
      setStatus("error");
      setErrorMessage("An unexpected server error occurred.");
    }
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col bg-[#FAF8F5]">
      <Navigation />
      
      <main className="flex-grow w-full pt-32 pb-24 relative z-10 px-6 md:px-12 text-editorial-charcoal">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Headline and Info */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              <span className="font-mono text-xs text-editorial-terracotta tracking-widest">[ 07 // TRANSMISSION_NODE ]</span>
              <h1 className="text-5xl sm:text-6xl font-serif tracking-tight uppercase leading-none text-editorial-charcoal">
                LET&apos;S<br />
                BUILD<br />
                SOMETHING<br />
                <span className="text-editorial-terracotta font-serif">REAL.</span>
              </h1>
              <p className="text-editorial-graphite text-xs sm:text-sm font-light leading-relaxed max-w-sm mt-3">
                Open to opportunities involving AI, computer vision, embedded systems, IoT, and intelligent hardware–software systems.
              </p>
            </div>

            {/* Direct contact hooks */}
            <div className="flex flex-col gap-5 font-mono text-[10px] uppercase tracking-widest mt-4">
              <div className="flex items-center gap-3 border-t border-editorial-charcoal/5 pt-4">
                <Phone size={14} className="text-editorial-olive" />
                <div>
                  <span className="text-editorial-graphite/40 text-[7.5px] block font-bold">voice line</span>
                  <a href="tel:+917871588888" className="text-editorial-charcoal hover:text-editorial-terracotta font-bold">
                    +91 7871588888
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-editorial-charcoal/5 pt-4">
                <Mail size={14} className="text-editorial-terracotta" />
                <div>
                  <span className="text-editorial-graphite/40 text-[7.5px] block font-bold">direct mail</span>
                  <a href="mailto:nagananditaarumugam@gmail.com" className="text-editorial-charcoal hover:text-editorial-terracotta font-bold">
                    nagananditaarumugam@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 border-t border-editorial-charcoal/5 pt-4 border-b border-editorial-charcoal/5 pb-4">
                <MapPin size={14} className="text-editorial-graphite" />
                <div>
                  <span className="text-editorial-graphite/40 text-[7.5px] block font-bold">location coord</span>
                  <span className="text-editorial-charcoal font-bold">Dindigul, Tamil Nadu, India</span>
                </div>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-4 items-center">
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 border border-editorial-charcoal/10 rounded-full hover:text-editorial-terracotta hover:border-editorial-terracotta transition-colors bg-editorial-cream/25"
                aria-label="LinkedIn Profile Link"
              >
                <FaLinkedin size={15} />
              </a>
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noreferrer"
                className="p-3 border border-editorial-charcoal/10 rounded-full hover:text-editorial-terracotta hover:border-editorial-terracotta transition-colors bg-editorial-cream/25"
                aria-label="GitHub Repository Link"
              >
                <FaGithub size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-8 border border-editorial-charcoal/10 bg-editorial-cream/25 rounded-sm relative">
            <div className="absolute top-2 right-2 font-mono text-[7px] text-editorial-graphite/40 tracking-widest uppercase">
              FORM // TRANSMIT_UNIT
            </div>

            <h2 className="text-lg font-serif uppercase tracking-tight mb-8">
              SUBMIT INQUIRY
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-name" className="font-mono text-[8px] text-editorial-graphite uppercase font-bold tracking-widest">
                  Name
                </label>
                <input 
                  type="text" 
                  id="form-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  placeholder="Your full name"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-editorial-charcoal/10 text-xs focus:border-editorial-terracotta focus:outline-none transition-colors rounded-sm"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-email" className="font-mono text-[8px] text-editorial-graphite uppercase font-bold tracking-widest">
                  Email Address
                </label>
                <input 
                  type="email" 
                  id="form-email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your.email@domain.com"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-editorial-charcoal/10 text-xs focus:border-editorial-terracotta focus:outline-none transition-colors rounded-sm"
                />
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-subject" className="font-mono text-[8px] text-editorial-graphite uppercase font-bold tracking-widest">
                  Subject
                </label>
                <input 
                  type="text" 
                  id="form-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                  placeholder="Purpose of inquiry"
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-editorial-charcoal/10 text-xs focus:border-editorial-terracotta focus:outline-none transition-colors rounded-sm"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label htmlFor="form-message" className="font-mono text-[8px] text-editorial-graphite uppercase font-bold tracking-widest">
                  Message Body
                </label>
                <textarea 
                  id="form-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                  rows={5}
                  placeholder="Details of your proposed build or opportunity..."
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-editorial-charcoal/10 text-xs focus:border-editorial-terracotta focus:outline-none transition-colors rounded-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                disabled={status === "sending"}
                className="w-full py-4 bg-editorial-charcoal text-editorial-softWhite hover:bg-editorial-terracotta font-mono text-[9px] uppercase tracking-widest transition-colors flex items-center justify-center gap-2 rounded-sm shadow-sm font-bold"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={12} className="animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={12} />
                    <span>SEND MESSAGE</span>
                  </>
                )}
              </button>

              {/* Status messages */}
              {status === "success" && (
                <div className="flex items-center gap-2 text-editorial-olive font-mono text-[9.5px] uppercase bg-editorial-olive/5 border border-editorial-olive/20 p-3 rounded-sm animate-fade-in">
                  <CheckCircle2 size={13} />
                  <span>Sent successfully. I will get back to you shortly.</span>
                </div>
              )}

              {status === "error" && (
                <div className="flex items-center gap-2 text-editorial-terracotta font-mono text-[9.5px] uppercase bg-editorial-terracotta/5 border border-editorial-terracotta/20 p-3 rounded-sm animate-fade-in">
                  <AlertCircle size={13} />
                  <span>Failed — {errorMessage || "try again."}</span>
                </div>
              )}
            </form>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
