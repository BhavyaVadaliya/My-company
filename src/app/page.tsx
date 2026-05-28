"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import WhyChooseSection from "@/components/WhyChooseSection";
import PortfolioSection from "@/components/PortfolioSection";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [showHero, setShowHero] = useState(false);
  const [isPastHero, setIsPastHero] = useState(false);

  // Track scroll position to coordinate seamless curtain underlay reveal
  useEffect(() => {
    if (!showHero) return;

    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      // Triggers handoff state once hero scrolls out of view
      setIsPastHero(window.scrollY >= heroHeight - 5);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Initial check
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [showHero]);

  return (
    <>
      {/* 1. Main Hero Landing Content (Orchestrates Stacking reveal) */}
      {showHero && (
        <main className="w-full flex flex-col bg-[#faf9f6] relative">
          
          {/* A. Hero Section (sits on top, z-20, scrolls up normally) */}
          <div className="relative z-20 bg-[#faf9f6] w-full">
            <HeroSection />
          </div>

          {/* B. Services Section (reveals from behind) */}
          {/* Sits as a fixed underlay when scroll is < 100vh, then swaps to relative flow seamlessly */}
          <div 
            className={
              isPastHero 
                ? "relative z-10 w-full bg-[#faf9f6]" 
                : "fixed inset-0 z-10 w-full h-screen bg-[#faf9f6] pointer-events-none"
            }
          >
            <div className={isPastHero ? "" : "pointer-events-auto h-full w-full overflow-hidden"}>
              <ServicesSection />
            </div>
          </div>

          {/* C. Scrollable Spacer (creates the physical scroll container height while fixed reveal is in progress) */}
          {!isPastHero && (
            <div className="h-screen w-full pointer-events-none relative z-0" />
          )}

          {/* D+E. Sticky About → WhyChoose slides over it */}
          {/* About sticks at top (z-10); WhyChoose (z-20) scrolls up and covers it */}
          <div className="relative w-full">

            {/* D. About Section — sticky, freezes in place */}
            <div className="sticky top-0 z-10 w-full bg-[#faf9f6]">
              <AboutSection />
            </div>

            {/* E. Why Choose Us — slides up over the frozen About section */}
            <div className="relative z-20 w-full">
              <WhyChooseSection />
            </div>

            {/* F. Portfolio / Our Work — flows naturally after WhyChoose */}
            <div className="relative z-20 w-full">
              <PortfolioSection />
            </div>

          </div>

        </main>
      )}

      {/* 2. Preloader Loading Screen */}
      {loading && (
        <LoadingScreen 
          onStartExit={() => setShowHero(true)}
          onComplete={() => setLoading(false)}
        />
      )}
    </>
  );
}
