"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  ArrowRight, 
  ArrowUpRight
} from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Cursor coordinate tracking for smooth 3D tilting
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    // Calculate displacement from center (-0.5 to +0.5)
    const x = (clientX / innerWidth) - 0.5;
    const y = (clientY / innerHeight) - 0.5;
    setMousePos({ x, y });
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen w-full flex flex-col items-center justify-between bg-[#faf9f6] text-[#0f172a] overflow-hidden font-sans"
      style={{ perspective: 1000 }}
    >
      
      {/* 1. SOFT ENVIRONMENTAL GRIDS */}
      <div className="absolute inset-0 bg-dot-matrix opacity-70 pointer-events-none animate-pulse duration-[8000ms]" />
      <div className="absolute inset-0 bg-enterprise-grid opacity-50 pointer-events-none" />
      <div className="absolute inset-0 mask-radial-vignette pointer-events-none" />

      {/* 2. 16x 3D FLOATING IT & CODING SERVICES LOGOS (RAW WATERMARKS - WITH SCROLL-DRIVEN CROSSOVER) */}
      
      {/* A. PLATFORM & E-COMMERCE WATERMARKS */}
      
      {/* 1. SHOPIFY (TOP-RIGHT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.3 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -45, mousePos.x * -45 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -45, mousePos.y * -45 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 22,
          rotateY: mousePos.x * -22,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-28 right-[12%] z-0 pointer-events-none hidden md:block animate-float-1 w-16 h-16 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M78 28.5L50 15L22 28.5V71.5L50 85L78 71.5V28.5Z" fill="#95bf47" fillOpacity="0.1" stroke="#95bf47" strokeWidth="4.5" />
          <path d="M50 15 L22 28.5 M50 15 L78 28.5 M50 15 V85" stroke="#95bf47" strokeWidth="2.5" />
          <path d="M50 35 C58 35 58 43 50 43 C42 43 42 51 50 51" stroke="#7ab55c" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* 2. WORDPRESS (MIDDLE-LEFT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.38 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -30, mousePos.x * -30 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -30, mousePos.y * -30 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 15,
          rotateY: mousePos.x * -15,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[32%] left-[4%] z-0 pointer-events-none hidden lg:block animate-float-2 w-14 h-14 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="32" fill="#21759b" fillOpacity="0.1" stroke="#21759b" strokeWidth="4.5" />
          <path d="M32 40L42 66L50 46L58 66L68 40" stroke="#21759b" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* 3. WOOCOMMERCE (BOTTOM-RIGHT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.46 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -55, mousePos.x * -55 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -55, mousePos.y * -55 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 28,
          rotateY: mousePos.x * -28,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[35%] right-[6%] z-0 pointer-events-none hidden lg:block animate-float-3 w-15 h-15 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 50 C20 32 80 32 80 50 C80 68 20 68 20 50 Z" fill="#96588a" fillOpacity="0.1" stroke="#96588a" strokeWidth="4.5" />
          <circle cx="38" cy="50" r="7" fill="#96588a" />
          <circle cx="62" cy="50" r="7" fill="#96588a" />
        </svg>
      </motion.div>

      {/* 4. E-COMMERCE (TOP-LEFT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.54 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -25, mousePos.x * -25 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -25, mousePos.y * -25 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 18,
          rotateY: mousePos.x * -18,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-28 left-[12%] z-0 pointer-events-none hidden md:block animate-float-4 w-14 h-14 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 25 H28 L36 58 H72 L78 34 H32" stroke="#2563eb" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="42" cy="70" r="6" fill="#2563eb" />
          <circle cx="68" cy="70" r="6" fill="#2563eb" />
        </svg>
      </motion.div>

      {/* 5. MAGENTO (MIDDLE-RIGHT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.62 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -50, mousePos.x * -50 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -50, mousePos.y * -50 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 25,
          rotateY: mousePos.x * -25,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[32%] right-[4%] z-0 pointer-events-none hidden lg:block animate-float-1 w-14 h-14 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15 L80 32 V68 L50 85 L20 68 V32 Z" fill="#F26322" fillOpacity="0.1" stroke="#F26322" strokeWidth="4.5" />
          <path d="M50 25 L68 35 V65 L50 75 M50 25 L32 35 V65 L50 75" stroke="#F26322" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* 6. SALESFORCE (BOTTOM-LEFT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.7 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -35, mousePos.x * -35 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -35, mousePos.y * -35 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 18,
          rotateY: mousePos.x * -18,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[35%] left-[6%] z-0 pointer-events-none hidden lg:block animate-float-2 w-14 h-14 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M35 60 C25 60 22 50 30 42 C30 30 48 24 56 32 C68 24 82 34 78 46 C84 50 82 60 72 60 H35 Z" fill="#00A1E0" fillOpacity="0.1" stroke="#00A1E0" strokeWidth="4.5" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* 7. SQUARESPACE (TOP CENTER-LEFT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.78 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -20, mousePos.x * -20 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -20, mousePos.y * -20 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.10, 0]),
          rotateX: mousePos.y * 12,
          rotateY: mousePos.x * -12,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[14%] left-[28%] z-0 pointer-events-none hidden xl:block animate-float-3 w-13 h-13 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M30 40 C30 30 40 30 50 35 C60 40 70 30 70 40 C70 50 60 50 50 45 C40 40 30 50 30 40 Z" fill="#0f172a" fillOpacity="0.05" stroke="#0f172a" strokeWidth="4.5" />
          <path d="M40 50 C40 40 50 40 60 45 C70 50 70 60 60 60 C50 60 45 52 40 50" stroke="#0f172a" strokeWidth="3.5" />
        </svg>
      </motion.div>

      {/* 8. WEBFLOW (TOP CENTER-RIGHT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.86 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -20, mousePos.x * -20 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -20, mousePos.y * -20 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 12,
          rotateY: mousePos.x * -12,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[14%] right-[28%] z-0 pointer-events-none hidden xl:block animate-float-4 w-13 h-13 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 30 L38 70 L48 45 L58 70 L78 30" stroke="#4353ff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 70 H48 M58 70 H68" stroke="#4353ff" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* 9. WIX (BOTTOM CENTER-LEFT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.94 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -40, mousePos.x * -40 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -40, mousePos.y * -40 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 20,
          rotateY: mousePos.x * -20,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[20%] left-[22%] z-0 pointer-events-none hidden xl:block animate-float-1 w-13 h-13 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 35 L30 65 L40 35 M40 35 L50 65 L60 35" stroke="#111" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="50" cy="25" r="5" fill="#2563eb" />
          <path d="M72 35 L82 65 M82 35 L72 65" stroke="#111" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      </motion.div>

      {/* 10. BIGCOMMERCE (BOTTOM CENTER-RIGHT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.02 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -40, mousePos.x * -40 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -40, mousePos.y * -40 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 20,
          rotateY: mousePos.x * -20,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[20%] right-[22%] z-0 pointer-events-none hidden xl:block animate-float-2 w-13 h-13 select-none"
      >
        <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M24 32 H44 C54 32 54 44 44 44 H24 M24 44 H46 C56 44 56 58 46 58 H24 V32" stroke="#192a56" strokeWidth="5.5" strokeLinejoin="round" />
          <path d="M24 32 V58" stroke="#192a56" strokeWidth="5" />
        </svg>
      </motion.div>

      {/* B. CODING & DEVELOPER INFRASTRUCTURE WATERMARKS */}
      
      {/* 11. REACT (MIDDLE CENTER-LEFT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.1 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -40, mousePos.x * -40 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -40, mousePos.y * -40 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 20,
          rotateY: mousePos.x * -20,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[48%] left-[16%] z-0 pointer-events-none hidden xl:block animate-float-3 w-14 h-14 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="50" cy="50" rx="8" ry="32" transform="rotate(30 50 50)" stroke="#61dafb" strokeWidth="4.5" />
          <ellipse cx="50" cy="50" rx="8" ry="32" transform="rotate(90 50 50)" stroke="#61dafb" strokeWidth="4.5" />
          <ellipse cx="50" cy="50" rx="8" ry="32" transform="rotate(150 50 50)" stroke="#61dafb" strokeWidth="4.5" />
          <circle cx="50" cy="50" r="5.5" fill="#61dafb" />
        </svg>
      </motion.div>

      {/* 12. AWS (MIDDLE CENTER-RIGHT Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.18 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -40, mousePos.x * -40 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -40, mousePos.y * -40 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 20,
          rotateY: mousePos.x * -20,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[48%] right-[16%] z-0 pointer-events-none hidden xl:block animate-float-4 w-14 h-14 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 64 C35 78, 65 78, 78 64" stroke="#ff9900" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M74 58 L78 64 L72 68" stroke="#ff9900" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M30 40 L38 22 L46 40 M34 32 H42" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M48 22 L52 40 L56 30 L60 40 L64 22" stroke="#0f172a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* 13. DOCKER (BOTTOM LEFT-Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.26 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -45, mousePos.x * -45 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -45, mousePos.y * -45 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 22,
          rotateY: mousePos.x * -22,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[15%] left-[4%] z-0 pointer-events-none hidden lg:block animate-float-1 w-14 h-14 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 62 C22 45, 78 45, 78 62 H22 Z" fill="#2496ed" fillOpacity="0.1" stroke="#2496ed" strokeWidth="4" />
          <rect x="36" y="32" width="10" height="10" fill="#2496ed" fillOpacity="0.1" stroke="#2496ed" strokeWidth="3" />
          <rect x="48" y="32" width="10" height="10" fill="#2496ed" fillOpacity="0.1" stroke="#2496ed" strokeWidth="3" />
          <rect x="42" y="20" width="10" height="10" fill="#2496ed" fillOpacity="0.1" stroke="#2496ed" strokeWidth="3" />
        </svg>
      </motion.div>

      {/* 14. GITHUB (BOTTOM RIGHT-Gutter) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.34 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -45, mousePos.x * -45 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -45, mousePos.y * -45 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 22,
          rotateY: mousePos.x * -22,
          transformStyle: "preserve-3d",
        }}
        className="absolute bottom-[15%] right-[4%] z-0 pointer-events-none hidden lg:block animate-float-2 w-14 h-14 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 15 C30 15, 15 30, 15 50 C15 66, 26 80, 40 85 C42 85, 43 84, 43 83 V77 C33 79, 31 73, 31 73 C29 69, 26 68, 26 68 C23 66, 26 66, 26 66 C29 66, 31 69, 31 69 C34 74, 38 73, 40 72 C40 69, 41 67, 43 66 C35 65, 27 62, 27 48 C27 44, 28 41, 30 38 C30 37, 28 33, 30 28 C30 28, 33 27, 40 32 C43 31, 47 30, 50 30 C53 30, 57 31, 60 32 C67 27, 70 28, 70 28 C72 33, 70 37, 70 38 C72 41, 73 44, 73 48 C73 62, 65 65, 57 66 C58 67, 59 69, 59 72 V83 C59 84, 60 85, 62 85 C76 80, 87 66, 87 50 C87 30, 70 15, 50 15 Z" fill="#0f172a" fillOpacity="0.08" stroke="#0f172a" strokeWidth="3.5" />
        </svg>
      </motion.div>

      {/* 15. PYTHON (TOP HEADER CENTER-LEFT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.42 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -20, mousePos.x * -20 + 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -20, mousePos.y * -20 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 12,
          rotateY: mousePos.x * -12,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[22%] left-[20%] z-0 pointer-events-none hidden xl:block animate-float-3 w-13 h-13 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 16 C38 16, 34 20, 34 28 H46 V32 H26 C18 32, 16 38, 16 50 C16 62, 20 64, 28 64 H34 V56 C34 44, 38 40, 50 40 H64 V36 C64 24, 62 16, 50 16 Z" fill="#3776ab" fillOpacity="0.1" stroke="#3776ab" strokeWidth="4" />
          <path d="M50 84 C62 84, 66 80, 66 72 H54 V68 H74 C82 68, 84 62, 84 50 C84 38, 80 36, 72 36 H66 V44 C66 56, 62 60, 50 60 H36 V64 C36 76, 38 84, 50 84 Z" fill="#ffd43b" fillOpacity="0.1" stroke="#ffd43b" strokeWidth="4" />
        </svg>
      </motion.div>

      {/* 16. CODE TAG (TOP HEADER CENTER-RIGHT) */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 100, damping: 15, delay: 1.5 }}
        style={{
          x: useTransform(scrollYProgress, [0, 0.8], [mousePos.x * -20, mousePos.x * -20 - 900]),
          y: useTransform(scrollYProgress, [0, 0.8], [mousePos.y * -20, mousePos.y * -20 - 200]),
          opacity: useTransform(scrollYProgress, [0, 0.5], [0.12, 0]),
          rotateX: mousePos.y * 12,
          rotateY: mousePos.x * -12,
          transformStyle: "preserve-3d",
        }}
        className="absolute top-[22%] right-[20%] z-0 pointer-events-none hidden xl:block animate-float-4 w-13 h-13 select-none"
      >
        <svg viewBox="0 0 100 100" fill="none" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M34 35 L18 50 L34 65 M66 35 L82 50 L66 65 M54 28 L46 72" stroke="#2563eb" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.div>

      {/* 3. MINIMAL NAV BAR (PRESERVED FOR LOGO FLIGHT) */}
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-7xl mx-auto px-6 h-24 flex items-center justify-between z-35"
      >
        <div className="flex items-center gap-3 select-none">
          <motion.div
            layoutId="logo-container"
            className="flex items-center justify-center w-7 h-7 cursor-pointer"
            transition={{ type: "spring", stiffness: 90, damping: 15 }}
          >
            <svg
              viewBox="0 0 100 100"
              fill="none"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                layoutId="logo-white-path"
                d="M50 15 L85 80 H67 L50 48 L33 80 H15 Z"
                stroke="#0f172a"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <motion.path
                layoutId="logo-blue-path"
                d="M50 48 L60 67 H40 Z"
                fill="none"
                stroke="#2563eb"
                strokeWidth="5"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
          <span className="font-sans font-bold text-[13px] tracking-[0.35em] text-slate-900 uppercase">
            AETHERIC
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-10 text-[11px] font-bold tracking-[0.2em] text-slate-500 uppercase">
          {["Architecture", "Managed Cloud", "Security", "Case Studies"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(" ", "-")}`}
              className="hover:text-slate-900 transition-colors duration-200"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded bg-slate-900 hover:bg-slate-800 text-[10.5px] font-bold tracking-widest text-white uppercase transition-all duration-300 shadow"
          >
            Request Demo
            <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-slate-400" />
          </a>
        </div>
      </motion.header>

      {/* 4. CENTERED HERO SECTION CONTENT (HUMAN-DESIGNED & HIGH-END EDITORIAL) */}
      <main className="w-full max-w-7xl mx-auto px-6 py-12 lg:py-16 flex flex-col items-center text-center z-10 flex-1 justify-center space-y-12">
        
        {/* Editorial Text Center-Block */}
        <div className="flex flex-col items-center space-y-6 max-w-4xl">
          {/* Brand Accent Tag */}
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] text-slate-600 font-sans tracking-widest uppercase font-bold"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
            <span>CLOUD COMPLIANCE & ARCHITECTURE SYSTEMS</span>
          </motion.div>

          {/* Large Centered Title */}
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-[62px] font-sans font-bold tracking-tight leading-[1.08] text-slate-900 max-w-3xl"
          >
            The Infrastructure Standard for <br />
            <span className="text-blue-600 relative inline-block">
              Global Enterprise Operations.
            </span>
          </motion.h1>

          {/* Centered spacious subhead */}
          <motion.p
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-[14px] sm:text-[15.5px] text-slate-500 leading-relaxed font-normal"
          >
            Aetheric Systems engineers secure, multi-region cloud infrastructures and automated Kubernetes delivery channels. We align complex server networks with stringent risk governance matrices to power leading digital corporations.
          </motion.p>

          {/* Centered CTAs */}
          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 pt-2 w-full sm:w-auto justify-center"
          >
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 rounded bg-blue-600 hover:bg-blue-700 font-bold text-xs tracking-widest uppercase text-white shadow-lg shadow-blue-500/10 hover:scale-[1.01] active:scale-[0.99] transition-all duration-300"
            >
              Deploy Infrastructure Stack
              <ArrowRight className="ml-2 w-4 h-4" />
            </a>
            
            <a
              href="#docs"
              className="inline-flex items-center justify-center px-8 py-4 rounded border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 font-bold text-xs tracking-widest uppercase text-slate-700 transition-all duration-300 shadow-sm"
            >
              Request Consultation
            </a>
          </motion.div>
        </div>

      </main>

    </div>
  );
}
