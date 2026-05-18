"use client";

import React, { useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, Sparkles, Volume2, Maximize2 } from "lucide-react";

export default function Hero({ preloaderDone }: { preloaderDone: boolean }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const timelineTimeRef = useRef<HTMLSpanElement>(null);

  // Framer Motion parallax values for text (fallback / backup layer scroll)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const textY = useTransform(scrollYProgress, [0, 0.5], [0, -120]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !mockupRef.current || !overlayRef.current || !progressBarRef.current) return;

    // Sticky pinning using GSAP ScrollTrigger
    const scrollTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // smooth scrub transition
        invalidateOnRefresh: true,
      },
    });

    // 1. Zoom in the glassmorphic mockup frame
    // 2. Intensify the dark gradient overlay inside the mockup frame
    // 3. Drive the video progress seek line to 100%
    scrollTimeline
      .to(mockupRef.current, {
        scale: 1.15,
        y: -40,
        ease: "none",
      })
      .to(overlayRef.current, {
        opacity: 0.85,
        ease: "none",
      }, 0)
      .to(progressBarRef.current, {
        width: "100%",
        ease: "none",
      }, 0);

    // Custom ticker to animate the text timestamp (0:00 to 0:10) based on scroll progress
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (timelineTimeRef.current) {
          const seconds = Math.floor(self.progress * 10);
          timelineTimeRef.current.textContent = `0:0${seconds} / 0:10`;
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
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 90,
        damping: 14,
      },
    },
  };

  return (
    <section
      ref={containerRef}
      id="home"
      className="relative h-[200vh] bg-gradient-to-b from-[#0a0e27] to-[#14183d] text-white overflow-hidden"
    >
      {/* 1. Background Orb Animations */}
      {/* Cyan Orb - moves smoothly in looping X+Y pattern */}
      <motion.div
        animate={{
          x: [0, 80, -60, 110, 0],
          y: [0, 130, 40, -90, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 15,
          ease: "easeInOut",
        }}
        className="absolute top-[15vh] left-[20vw] w-[35vw] h-[35vw] rounded-full bg-[#00d4ff]/10 blur-[130px] mix-blend-screen pointer-events-none z-0"
      />

      {/* Purple Orb - moves in opposite looping X+Y pattern */}
      <motion.div
        animate={{
          x: [0, -100, 70, -40, 0],
          y: [0, -90, 120, 50, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 20,
          ease: "easeInOut",
        }}
        className="absolute bottom-[20vh] right-[15vw] w-[32vw] h-[32vw] rounded-full bg-[#7c3aed]/10 blur-[130px] mix-blend-screen pointer-events-none z-0"
      />

      {/* Grid background layer */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Pinned Sticky Wrapper */}
      <div 
        ref={stickyRef}
        className="sticky top-0 w-full h-screen flex flex-col justify-between py-24 px-6 z-10 overflow-hidden"
      >
        {/* Ambient Top Shadow Overlay */}
        <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-[#0a0e27] to-transparent pointer-events-none" />

        {/* Centered Main Content Area */}
        <div className="flex-1 flex flex-col items-center justify-center max-w-5xl mx-auto w-full text-center gap-10">
          
          {/* Headline, Subhead, CTA (hooked to Framer Motion entry stagger + Parallax scroll) */}
          <motion.div
            ref={textRef}
            style={{ y: textY, opacity: textOpacity }}
            variants={textContainerVariants as any}
            initial="hidden"
            animate={animateState}
            className="flex flex-col items-center gap-6 relative z-20 select-none"
          >
            {/* Upper Badge */}
            <motion.div
              variants={itemVariants as any}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md text-[10px] font-black uppercase tracking-widest text-cyan-400"
            >
              <Sparkles size={10} className="animate-pulse" />
              <span>Next-Gen Paradigm</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants as any}
              className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[1.05] bg-clip-text text-transparent bg-gradient-to-b from-white to-zinc-400"
            >
              Welcome to Future <br />
              <span className="animate-gradient-text bg-gradient-to-r from-[#00d4ff] via-[#7c3aed] to-[#00d4ff] text-transparent bg-clip-text font-black italic">
                Vision
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={itemVariants as any}
              className="max-w-xl text-zinc-400 text-sm md:text-base leading-relaxed tracking-wide font-normal"
            >
              Experience the power of next-generation design and technology. Defy absolute bounds and construct gorgeous layout systems built for the modern edge.
            </motion.p>

            {/* CTA Button with Glow Shadows & Hover Transforms */}
            <motion.div variants={itemVariants as any} className="mt-2">
              <motion.button
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0px 0px 25px rgba(0, 212, 255, 0.4)",
                  borderColor: "rgba(0, 212, 255, 0.6)"
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 350, damping: 18 }}
                onClick={() => {
                  const content = document.getElementById("explore-content");
                  if (content) content.scrollIntoView({ behavior: "smooth" });
                }}
                className="relative flex items-center justify-center bg-white text-[#0a0e27] font-black uppercase tracking-widest text-[11px] px-8 py-4 rounded-full border border-white/20 transition-colors shadow-2xl cursor-none"
                data-cursor="hover"
                data-cursor-text="GOTO"
              >
                Explore Now
              </motion.button>
            </motion.div>
          </motion.div>

          {/* 2. Glassmorphic Mock Video Frame / Dashboard UI Console */}
          <motion.div
            ref={mockupRef}
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={preloaderDone ? { scale: 0.8, opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl h-[280px] sm:h-[360px] rounded-3xl border border-white/10 bg-zinc-950/20 backdrop-blur-md overflow-hidden shadow-2xl flex flex-col justify-between p-4 cursor-none"
            data-cursor="drag"
            data-cursor-text="PLAY"
          >
            {/* Moving SPECULAR sheen or background shifts */}
            <div className="absolute inset-0 bg-gradient-to-tr from-[#00d4ff]/5 to-[#7c3aed]/5 opacity-60 pointer-events-none" />

            {/* Interactive Particle simulation background */}
            <div className="absolute inset-0 bg-[radial-gradient(rgba(0,212,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

            {/* Darkening Gradient Overlay whose intensity increases with scroll */}
            <div 
              ref={overlayRef}
              className="absolute inset-0 bg-gradient-to-t from-black via-zinc-950/60 to-transparent opacity-10 pointer-events-none transition-opacity" 
            />

            {/* Mock Video Console Top Header bar */}
            <div className="relative z-10 flex justify-between items-center w-full bg-white/5 border border-white/5 px-4 py-2.5 rounded-2xl backdrop-blur-md">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
              </div>
              <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase select-none">
                PREVIEW: CORE SYSTEMS VIDEO
              </span>
              <Maximize2 size={12} className="text-zinc-500" />
            </div>

            {/* Center Play Icon Overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
              <motion.div 
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
                className="w-16 h-16 rounded-full bg-white/5 border border-white/15 backdrop-blur-xl flex items-center justify-center shadow-xl shadow-black/30 group-hover:scale-110 transition-transform cursor-none"
              >
                <Play size={20} className="text-white fill-white ml-1 translate-x-[1px]" />
              </motion.div>
            </div>

            {/* Mock Video Console Player Controls Track */}
            <div className="relative z-10 w-full bg-zinc-950/80 border border-white/5 p-4 rounded-2xl backdrop-blur-xl flex flex-col gap-3">
              
              {/* Playback Seek Line track */}
              <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden relative">
                <div 
                  ref={progressBarRef}
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#00d4ff] to-[#7c3aed] w-[5%] shadow-[0_0_8px_rgba(0,212,255,0.7)]" 
                />
              </div>

              {/* Controls Footer */}
              <div className="flex justify-between items-center text-[10px] font-bold text-zinc-400">
                <div className="flex items-center gap-4">
                  <Play size={12} className="text-white fill-white cursor-none" />
                  <span ref={timelineTimeRef}>0:00 / 0:10</span>
                </div>
                <div className="flex items-center gap-4">
                  <Volume2 size={12} className="text-zinc-400" />
                  <span>1080p</span>
                </div>
              </div>

            </div>
          </motion.div>

        </div>

        {/* 5. Scroll bounce Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          onClick={() => {
            const content = document.getElementById("explore-content");
            if (content) content.scrollIntoView({ behavior: "smooth" });
          }}
          className="relative z-20 flex flex-col items-center gap-2 cursor-none select-none"
          data-cursor="hover"
          data-cursor-text="EXPLORE"
        >
          <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase">
            Scroll to explore
          </span>
          <div className="w-5 h-9 rounded-full border-2 border-zinc-800 flex justify-center p-1">
            <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
