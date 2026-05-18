"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState("Home");

  const navItems = ["Home", "Showcase", "Lab", "Contact"];

  const handleNavClick = (item: string) => {
    setActiveItem(item);
    setIsOpen(false);
    // Find target section on page and scroll smoothly
    const element = document.getElementById(item.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 p-6 flex justify-between items-center w-full max-w-7xl mx-auto">
      {/* Brand logo */}
      <div 
        className="flex items-center gap-2 text-zinc-900 font-black select-none" 
        data-cursor="hover" 
        data-cursor-text="SYSTEMS"
      >
        <div className="relative flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-[#0d6852] to-[#1c2582] shadow-sm">
          <Activity className="text-white shrink-0" size={16} />
        </div>
        <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-900 to-zinc-700 font-black tracking-widest text-xs uppercase font-mono">
          ANTIGRAVITY SYSTEMS
        </span>
      </div>

      {/* Desktop navigation menu */}
      <nav className="hidden md:flex items-center gap-1 bg-white/60 border border-zinc-200/50 backdrop-blur-xl px-2 py-1.5 rounded-full shadow-lg shadow-zinc-100/30">
        {navItems.map((item) => (
          <button
            key={item}
            onClick={() => handleNavClick(item)}
            className={`relative px-4 py-2 text-sm font-semibold transition-colors duration-300 rounded-full cursor-none ${
              activeItem === item ? "text-zinc-900" : "text-zinc-500 hover:text-zinc-900"
            }`}
            data-cursor="hover"
          >
            {activeItem === item && (
              <motion.span
                layoutId="activeNavBackground"
                className="absolute inset-0 bg-zinc-900/5 border border-zinc-900/5 rounded-full"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {item}
          </button>
        ))}
      </nav>

      {/* Call to action button */}
      <div className="hidden md:block">
        <button
          onClick={() => handleNavClick("Contact")}
          className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-full cursor-none transition-all duration-300 shadow-md shadow-zinc-950/10 hover:shadow-zinc-950/20 border border-zinc-800/10"
          data-cursor="hover"
          data-cursor-text="TALK"
        >
          Let&apos;s Build <ArrowUpRight size={14} />
        </button>
      </div>

      {/* Mobile menu trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-zinc-900 bg-white/70 border border-zinc-200 p-2.5 rounded-full cursor-none focus:outline-none"
        data-cursor="hover"
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>

      {/* Mobile nav overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-24 left-6 right-6 z-50 bg-white/95 border border-zinc-200/80 backdrop-blur-xl rounded-3xl p-6 flex flex-col gap-4 shadow-2xl md:hidden"
          >
            {navItems.map((item) => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`py-3 px-4 text-left text-lg font-semibold border-b border-zinc-100 transition-colors ${
                  activeItem === item ? "text-[#0d6852]" : "text-zinc-650"
                }`}
              >
                {item}
              </button>
            ))}
            <button 
              onClick={() => handleNavClick("Contact")}
              className="flex items-center justify-between bg-zinc-900 hover:bg-zinc-800 text-white font-bold p-4 rounded-2xl mt-4"
            >
              Let&apos;s Build <ArrowUpRight size={18} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
