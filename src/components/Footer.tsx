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
    <footer id="contact" className="relative bg-zinc-950 px-6 pt-32 pb-16 overflow-hidden border-t border-zinc-900/60">
      {/* Background glowing sphere */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] h-[30vw] bg-gradient-to-tr from-violet-600/10 to-cyan-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-24 relative z-10">
        {/* Contact CTA Section */}
        <div className="flex flex-col items-center text-center gap-8 max-w-4xl mx-auto">
          <span className="text-[10px] font-black tracking-widest text-violet-500 uppercase">
            Have a concept?
          </span>
          <h2 className="text-4xl md:text-7xl font-black text-white leading-tight uppercase">
            LET&apos;S BEND THE <br />
            RULES TOGETHER
          </h2>
          <p className="text-zinc-400 max-w-lg text-sm md:text-base leading-relaxed">
            Connect with us to design high-performance digital architectures that leave gravity behind.
          </p>

          {/* Magnetic CTA Button */}
          <motion.button
            ref={buttonRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x: position.x, y: position.y }}
            transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            className="mt-6 inline-flex items-center justify-center w-40 h-40 md:w-48 md:h-48 rounded-full bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-zinc-200 transition-colors shadow-2xl cursor-none"
            data-cursor="hover"
            data-cursor-text="HELLO!"
          >
            Start Lab <br /> Project
          </motion.button>
        </div>

        {/* Footer Bottom Meta Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-white/5 text-zinc-500 text-xs">
          <div className="flex items-center gap-6">
            <span>© {new Date().getFullYear()} ANTIGRAVITY CREATIVE LAB.</span>
            <a href="#" className="hover:text-white transition-colors cursor-none" data-cursor="hover">Privacy</a>
            <a href="#" className="hover:text-white transition-colors cursor-none" data-cursor="hover">Terms</a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-all duration-300 p-2.5 bg-white/5 rounded-full border border-white/5 hover:border-violet-500/20 hover:bg-violet-950/20 cursor-none" data-cursor="hover" aria-label="Mail"><Mail size={15} /></a>
            <a href="#" className="hover:text-white transition-all duration-300 p-2.5 bg-white/5 rounded-full border border-white/5 hover:border-violet-500/20 hover:bg-violet-950/20 cursor-none" data-cursor="hover" aria-label="Creative Lab"><Sparkles size={15} /></a>
            <a href="#" className="hover:text-white transition-all duration-300 p-2.5 bg-white/5 rounded-full border border-white/5 hover:border-violet-500/20 hover:bg-violet-950/20 cursor-none" data-cursor="hover" aria-label="GitHub Repository"><Terminal size={15} /></a>
            <a href="#" className="hover:text-white transition-all duration-300 p-2.5 bg-white/5 rounded-full border border-white/5 hover:border-violet-500/20 hover:bg-violet-950/20 cursor-none" data-cursor="hover" aria-label="LinkedIn Profile"><Globe size={15} /></a>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-400 hover:text-white font-extrabold uppercase tracking-widest cursor-none bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-full border border-white/5 transition-all duration-300 hover:border-violet-500/20"
            data-cursor="hover"
            data-cursor-text="TOP"
          >
            Back to top <ArrowUp size={14} className="text-violet-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
