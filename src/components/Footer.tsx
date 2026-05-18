"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Globe, Mail, Sparkles, Terminal } from "lucide-react";

export default function Footer() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = clientX - (left + width / 2);
    const y = clientY - (top + height / 2);
    
    // Pull the button towards mouse (damped by dividing)
    setPosition({ x: x / 2.5, y: y / 2.5 });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative bg-[#f4f4f0] px-6 pt-32 pb-16 overflow-hidden border-t border-zinc-200/80">
      {/* Background glowing sphere */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[30vw] bg-gradient-to-tr from-[#0d6852]/5 to-[#3b42c4]/5 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-24 relative z-10">
        {/* Contact CTA Section */}
        <div className="flex flex-col items-center text-center gap-8 max-w-4xl mx-auto">
          <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase block font-mono">
            Have a project?
          </span>
          <h2 className="text-4xl md:text-6xl font-black text-zinc-900 leading-tight uppercase select-none">
            LET&apos;S BUILD RESILIENT <br />
            SYSTEMS TOGETHER
          </h2>
          <p className="text-zinc-550 max-w-lg text-xs md:text-sm leading-relaxed">
            Connect with our systems architects to design high-performance cloud pipelines that scale automatically.
          </p>

          {/* Magnetic CTA Button */}
          <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="mt-6 inline-flex items-center justify-center w-40 h-40 md:w-44 md:h-44 rounded-full bg-zinc-900 text-white font-black uppercase text-[10px] tracking-widest hover:bg-zinc-800 transition-colors shadow-2xl cursor-none font-mono"
            data-cursor="hover"
            data-cursor-text="TALK!"
          >
            Hire Our <br /> Engineers
          </motion.button>
        </div>

        {/* Footer Bottom Meta Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-zinc-200 text-zinc-500 text-xs">
          <div className="flex items-center gap-6">
            <span className="font-mono text-[10px]">© {new Date().getFullYear()} ANTIGRAVITY INFRASTRUCTURE SYSTEMS.</span>
            <a href="#" className="hover:text-zinc-900 transition-colors cursor-none" data-cursor="hover">Privacy</a>
            <a href="#" className="hover:text-zinc-900 transition-colors cursor-none" data-cursor="hover">Terms</a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-zinc-650 hover:text-zinc-900 transition-all duration-300 p-2.5 bg-white border border-zinc-200/80 rounded-full hover:bg-zinc-50 shadow-sm cursor-none" data-cursor="hover" aria-label="Mail"><Mail size={15} /></a>
            <a href="#" className="text-zinc-650 hover:text-zinc-900 transition-all duration-300 p-2.5 bg-white border border-zinc-200/80 rounded-full hover:bg-zinc-50 shadow-sm cursor-none" data-cursor="hover" aria-label="Systems"><Sparkles size={15} /></a>
            <a href="#" className="text-zinc-650 hover:text-zinc-900 transition-all duration-300 p-2.5 bg-white border border-zinc-200/80 rounded-full hover:bg-zinc-50 shadow-sm cursor-none" data-cursor="hover" aria-label="GitHub Repository"><Terminal size={15} /></a>
            <a href="#" className="text-zinc-650 hover:text-zinc-900 transition-all duration-300 p-2.5 bg-white border border-zinc-200/80 rounded-full hover:bg-zinc-50 shadow-sm cursor-none" data-cursor="hover" aria-label="LinkedIn Profile"><Globe size={15} /></a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-600 hover:text-zinc-900 font-extrabold uppercase tracking-widest cursor-none bg-white px-5 py-2.5 rounded-full border border-zinc-200 shadow-sm transition-all duration-300 hover:bg-zinc-50"
            data-cursor="hover"
            data-cursor-text="TOP"
          >
            Back to top <ArrowUp size={14} className="text-[#0d6852]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
