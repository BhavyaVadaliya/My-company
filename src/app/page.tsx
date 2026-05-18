"use client";

import React, { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TextReveal from "@/components/TextReveal";
import InteractiveShowcase from "@/components/InteractiveShowcase";
import Footer from "@/components/Footer";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Render static Preloader placeholder during SSR/Hydration to prevent white flash
    return <Preloader onComplete={() => {}} />;
  }

  return (
    <>
      {/* 1. Initial 0-100% full-screen counting Preloader */}
      <Preloader onComplete={() => setPreloaderDone(true)} />

      {/* 2. Unified smooth dynamic viewport framework */}
      <SmoothScroll>
        
        {/* Custom coordinate-reactive cursor */}
        <CustomCursor />

        {/* Floating navbar with animated shared layouts */}
        <Navbar />

        <main className="relative z-10 w-full flex flex-col bg-[#fafaf9]">
          {/* Stunning Pinned Future Vision Hero with scroll timeline zoom */}
          <Hero preloaderDone={preloaderDone} />

          {/* Core Philosophy Reveal (acting as the light continuation anchor block) */}
          <TextReveal />

          {/* Stunning, Scroll-pinned Interactive Systems Showcase */}
          <InteractiveShowcase />
        </main>

        {/* Premium coordinate-reactive footer with magnetic button */}
        <Footer />
      </SmoothScroll>
    </>
  );
}
