"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onStartExit: () => void;
  onComplete: () => void;
}

export default function LoadingScreen({ onStartExit, onComplete }: LoadingScreenProps) {
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Keep loader visible for a brief, professional transition (e.g. 2.4 seconds)
    const timer = setTimeout(() => {
      onStartExit();
      setIsDone(true);
    }, 2400);

    return () => clearTimeout(timer);
  }, [onStartExit]);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isDone && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.5, ease: [0.25, 1, 0.5, 1] } 
          }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#faf9f6] select-none"
        >
          {/* Top minimal progress bar line */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-slate-200 overflow-hidden">
            <motion.div 
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.2, ease: [0.1, 0.8, 0.2, 1] }}
              className="h-full bg-blue-600"
            />
          </div>

          <div className="relative flex flex-col items-center">
            {/* Minimalist vector corporate emblem */}
            <motion.div
              layoutId="logo-container"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mb-6 flex items-center justify-center cursor-default"
            >
              <svg
                width="64"
                height="64"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Sleek, sharp double-triangle/infinity A logo */}
                <motion.path
                  layoutId="logo-white-path"
                  d="M50 15 L85 80 H67 L50 48 L33 80 H15 Z"
                  stroke="#0f172a"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeDasharray="240"
                  initial={{ strokeDashoffset: 240 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.6, ease: "easeInOut" }}
                />
                <motion.path
                  layoutId="logo-blue-path"
                  d="M50 48 L60 67 H40 Z"
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeDasharray="80"
                  initial={{ strokeDashoffset: 80 }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{ duration: 1.2, delay: 0.6, ease: "easeInOut" }}
                />
              </svg>
            </motion.div>

            {/* Quiet, premium typography brand text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-col items-center gap-1.5"
            >
              <h2 className="text-[15px] font-medium font-sans tracking-[0.4em] text-slate-900 uppercase">
                A E T H E R I C
              </h2>
              <span className="text-[9px] font-mono tracking-[0.25em] text-slate-400 uppercase">
                INFRASTRUCTURE SYSTEMS
              </span>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
