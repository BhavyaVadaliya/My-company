"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function TextReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!textRef.current || !containerRef.current) return;

    // Target all individual reveal-char elements
    const chars = textRef.current.querySelectorAll(".reveal-char");

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 75%",
        end: "bottom 30%",
        scrub: 1,
      },
    });

    tl.fromTo(
      chars,
      { 
        opacity: 0.15, 
        color: "#d4d4d8" // zinc-300 in light mode
      },
      {
        opacity: 1,
        color: "#18181b", // deep charcoal in light mode
        stagger: 0.05,
        ease: "power1.out",
      }
    );

    return () => {
      // Clean up all scroll triggers tied to this component
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  const phrase = "WE BELIEVE THAT EVERY PIXEL SHOULD FLUIDLY SHIFT WITH INTENT. INTERACTION IS NOT MERELY RESPONSIVE—IT IS A LIVING DIALOGUE. GRAVITY IS A CONSTANT; WE CHOOSE ANTIGRAVITY.";

  return (
    <section
      id="explore-content"
      ref={containerRef}
      className="relative min-h-[80vh] flex items-center justify-center bg-[#fafaf9] px-6 py-32 select-none border-y border-zinc-200/60 overflow-hidden"
    >
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[30%] bg-[#0d6852]/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase block mb-8">
          Core philosophy
        </span>
        <h2
          ref={textRef}
          className="text-2xl sm:text-5xl font-black leading-relaxed sm:leading-loose tracking-wide uppercase text-zinc-300"
        >
          {phrase.split(" ").map((word, idx) => (
            <span key={idx} className="inline-block mr-4 mb-2 select-none">
              {word.split("").map((char, charIdx) => (
                <span
                  key={charIdx}
                  className="reveal-char inline-block"
                >
                  {char}
                </span>
              ))}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
