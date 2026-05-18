"use client";

import React, { useState } from "react";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TextReveal from "@/components/TextReveal";
import HorizontalScroll from "@/components/HorizontalScroll";
import InteractiveCards from "@/components/InteractiveCards";
import Footer from "@/components/Footer";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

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

        <main className="relative z-10 w-full flex flex-col bg-black">
          {/* Stunning Pinned Future Vision Hero with scroll timeline zoom */}
          <Hero preloaderDone={preloaderDone} />

          {/* Core Philosophy Reveal (acting as the dark continuation anchor block) */}
          <TextReveal />

          {/* Horizontal scroll pinned lab gallery */}
          <HorizontalScroll />

          {/* 3D specular spring tilt interactive playground */}
          <InteractiveCards />
        </main>

        {/* Premium coordinate-reactive footer with magnetic button */}
        <Footer />
      </SmoothScroll>
    </>
  );
}
