"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Terminal, Sparkles, ArrowRight, Play, Maximize2, ShieldCheck, Database, Cpu } from "lucide-react";

export default function Hero({ preloaderDone }: { preloaderDone: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timelineTimeRef = useRef<HTMLSpanElement>(null);

  // Scroll parallax transformations for the main text block
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !mockupRef.current || !overlayRef.current || !progressBarRef.current) return;

    // Premium Pinned GSAP scrub timeline
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2, // Premium damped scroll-to-zoom scrub
        invalidateOnRefresh: true,
      },
    });

    scrollTimeline
      .to(mockupRef.current, {
        scale: 1.12,
        y: -30,
        ease: "power2.inOut",
      })
      .to(overlayRef.current, {
        opacity: 0.85,
        ease: "none",
      }, 0)
      .to(progressBarRef.current, {
        width: "100%",
        ease: "none",
      }, 0);

    // Timeline count progression
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (timelineTimeRef.current) {
          const seconds = Math.floor(self.progress * 10);
          timelineTimeRef.current.textContent = `DEPLOY STATUS: 0${seconds}% COMPLETE`;
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  const animateState = preloaderDone ? "visible" : "hidden";

  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 16,
      },
    },
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-[200vh] bg-gradient-to-b from-[#faf9f5] to-[#f4f3ed] text-[#1a1d20] overflow-hidden"
    >
      {/* Structural layout outline background lines to maintain blueprint sophistication */}
      <div className="absolute left-[8vw] inset-y-0 w-[1px] bg-zinc-200/50 pointer-events-none hidden xl:block z-10" />
      <div className="absolute right-[8vw] inset-y-0 w-[1px] bg-zinc-200/50 pointer-events-none hidden xl:block z-10" />

      {/* Elegant, clean background color blends - minimal opacity for premium feeling */}
      <motion.div
        animate={{
          x: [0, 40, -30, 50, 0],
          y: [0, 70, 20, -50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "easeInOut",
        }}
        className="absolute top-[15vh] left-[20vw] w-[30vw] h-[30vw] rounded-full bg-[#0d6852]/3 blur-[120px] mix-blend-multiply pointer-events-none z-0"
      />

      <motion.div
        animate={{
          x: [0, -60, 40, -25, 0],
          y: [0, -50, 60, 30, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20vh] right-[20vw] w-[28vw] h-[28vw] rounded-full bg-[#1c2582]/3 blur-[120px] mix-blend-multiply pointer-events-none z-0"
      />

      {/* Corporate dot mesh matrix overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.012)_1px,transparent_1px)] bg-[size:28px_28px] pointer-events-none" />

      {/* Sticky layout container */}
      <div 
        ref={stickyRef}
        className="sticky top-0 w-full h-screen flex flex-col justify-between py-24 px-6 z-10 overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#faf9f5] to-transparent pointer-events-none" />

        {/* Center Content block */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-4xl mx-auto w-full text-center gap-10">
          
          {/* Headline Copy Group */}
          <motion.div
            ref={textRef}
            style={{ y: textY, opacity: textOpacity }}
            variants={textContainerVariants as any}
            initial="hidden"
            animate={animateState}
            className="flex flex-col items-center gap-6 relative z-20 select-none"
          >
            {/* Professional upper badge */}
            <motion.div
              variants={itemVariants as any}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/70 border border-zinc-200/70 backdrop-blur-md text-[9px] font-black uppercase tracking-widest text-[#0d6852] shadow-sm font-mono"
            >
              <Sparkles size={9} className="text-[#0d6852]" />
              <span>Enterprise Cloud & Infrastructure</span>
            </motion.div>

            {/* Premium Corporate Headline */}
            <motion.h1
              variants={itemVariants as any}
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-zinc-900"
            >
              Engineered for Infinite <br />
              <span className="animate-gradient-text bg-gradient-to-r from-[#1c2582] via-[#0d6852] to-[#1c2582] text-transparent bg-clip-text font-black">
                Scale
              </span>
            </motion.h1>

            {/* Sophisticated Corporate Subheading */}
            <motion.p
              variants={itemVariants as any}
              className="max-w-2xl text-zinc-550 text-xs md:text-sm leading-relaxed tracking-wide font-normal"
            >
              We construct highly resilient multi-cloud architectures, secure zero-trust enterprise network layers, and cognitive AI integration pipelines for leading global organizations demanding absolute stability.
            </motion.p>

            {/* High-contrast functional action buttons */}
            <motion.div variants={itemVariants as any} className="flex items-center gap-4 mt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const content = document.getElementById("process");
                  if (content) content.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white font-black uppercase tracking-widest text-[9px] px-7 py-3.5 rounded-full border border-zinc-800 transition-colors shadow-lg cursor-none"
                data-cursor="hover"
              >
                Request Demo <ArrowRight size={12} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, backgroundColor: "rgba(24,24,27,0.03)" }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  const content = document.getElementById("explore-content");
                  if (content) content.scrollIntoView({ behavior: "smooth" });
                }}
                className="flex items-center bg-transparent text-zinc-700 hover:text-zinc-900 font-black uppercase tracking-widest text-[9px] px-7 py-3.5 rounded-full border border-zinc-200 transition-all cursor-none"
                data-cursor="hover"
              >
                Read Docs
              </motion.button>
            </motion.div>
          </motion.div>

          {/* 2. Systems Terminal / Server Deployment Dashboard */}
          <motion.div
            ref={mockupRef}
            initial={{ scale: 0.8, opacity: 0, y: 80 }}
            animate={preloaderDone ? { scale: 0.8, opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl h-[280px] sm:h-[360px] rounded-3xl border border-zinc-200/80 bg-white/80 backdrop-blur-md overflow-hidden shadow-xl flex flex-col justify-between p-4 cursor-none z-10"
            data-cursor="hover"
            data-cursor-text="VIEW"
          >
            {/* Shimmer inside dashboard */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#1c2582]/2 to-[#0d6852]/2 opacity-50 pointer-events-none" />

            {/* Corporate Terminal Header */}
            <div className="relative z-10 flex justify-between items-center w-full bg-zinc-150/70 border border-zinc-200/50 px-4 py-2.5 rounded-2xl backdrop-blur-md">
              <div className="flex items-center gap-1.5">
                <Terminal size={12} className="text-zinc-500" />
                <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase select-none font-mono">
                  ANTIGRAVITY CLOUD DEPLOYMENT CONSOLE
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-450" />
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              </div>
            </div>

            {/* Inner Dashboard Telemetry - Represents actual IT logs rather than movie player */}
            <div className="relative flex-1 w-full flex items-center justify-between px-10 py-6 z-10">
              
              {/* Left Column: Build status logs */}
              <div className="flex flex-col gap-2.5 text-left font-mono text-[9px] text-zinc-400 select-none max-w-xs">
                <div className="flex items-center gap-2 text-zinc-600">
                  <span>$ antctl deploy --cluster=global-edge</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <ShieldCheck size={10} />
                  <span>✓ ZERO-TRUST GATEWAYS: ONLINE</span>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-700">
                  <Database size={10} />
                  <span>✓ COGNITIVE DB INTEGRITY: SECURED (SSL)</span>
                </div>
                <div className="flex items-center gap-1.5 text-zinc-500 animate-pulse">
                  <Cpu size={10} className="text-[#1c2582]" />
                  <span>COMPILING SERVER NODES...</span>
                </div>
              </div>

              {/* Right Column: Simulated Live network charts */}
              <div className="flex items-end gap-3 h-28 pr-6 select-none">
                <div className="w-6 bg-zinc-100 border border-zinc-200 rounded-t h-[60%] relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 bg-[#0d6852]/10 h-[50%]" />
                </div>
                <div className="w-6 bg-zinc-100 border border-zinc-200 rounded-t h-[85%] relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 bg-[#1c2582]/10 h-[80%]" />
                </div>
                <div className="w-6 bg-zinc-100 border border-zinc-200 rounded-t h-[45%] relative overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 bg-[#0d6852]/10 h-[30%]" />
                </div>
              </div>

            </div>

            {/* deployment Progress track */}
            <div className="relative z-10 w-full bg-zinc-50/90 border border-zinc-200/50 p-4 rounded-2xl backdrop-blur-xl flex flex-col gap-3">
              <div className="h-1 w-full bg-zinc-200 rounded-full overflow-hidden relative">
                <div 
                  ref={progressBarRef}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#1c2582] to-[#0d6852] w-[5%] shadow-[0_0_8px_rgba(28,37,130,0.15)]" 
                />
              </div>

              <div className="flex justify-between items-center text-[9px] font-bold text-zinc-500 font-mono">
                <div className="flex items-center gap-2">
                  <span ref={timelineTimeRef}>DEPLOY STATUS: 00% COMPLETE</span>
                </div>
                <div className="flex items-center gap-4">
                  <span>ZONE: global-us-east</span>
                  <span>SSL v1.3</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>

        {/* 5. Scroll Bounce Indicator */}
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onClick={() => {
            const content = document.getElementById("process");
            if (content) content.scrollIntoView({ behavior: "smooth" });
          }}
          className="relative z-20 flex flex-col items-center gap-2 cursor-none select-none"
          data-cursor="hover"
          data-cursor-text="SCROLL"
        >
          <span className="text-[9px] font-black tracking-widest text-zinc-400 uppercase font-mono">
            Scroll to deploy
          </span>
          <div className="w-5 h-8 rounded-full border border-zinc-300 flex justify-center p-1 bg-white/60">
            <div className="w-1 h-1.5 rounded-full bg-[#0d6852]" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
