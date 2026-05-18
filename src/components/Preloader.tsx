"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    let start = 0;
    const duration = 1800; // 1.8s load
    const intervalTime = 15;
    const step = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      start += step;
      if (start >= 100) {
        setCount(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsCompleted(true);
          setTimeout(() => {
            onComplete();
          }, 600); // Delay to complete sliding animation
        }, 200); // Hold at 100%
      } else {
        setCount(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isCompleted && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ 
            y: "-100%",
            transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050716] text-white"
        >
          {/* Specular glows in loader */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[35vw] h-[35vw] bg-violet-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute top-1/3 left-1/4 w-[20vw] h-[20vw] bg-cyan-500/5 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative flex flex-col items-center gap-6 max-w-sm w-full px-6">
            {/* Spinning badge */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400"
            >
              <Sparkles size={14} className="animate-spin text-cyan-400" style={{ animationDuration: "4s" }} />
              <span>Future Vision</span>
            </motion.div>

            {/* Glowing Digital Counter */}
            <h1 className="text-7xl font-black font-mono tracking-tighter text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] select-none tabular-nums">
              {count}%
            </h1>

            {/* Linear Progress Bar */}
            <div className="h-[2px] w-full bg-white/5 rounded-full overflow-hidden relative shadow-inner">
              <motion.div 
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-violet-600 shadow-[0_0_12px_rgba(6,182,212,0.8)]"
                style={{ width: `${count}%` }}
              />
            </div>

            {/* Subtext info */}
            <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase select-none">
              Initializing Core Systems
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
