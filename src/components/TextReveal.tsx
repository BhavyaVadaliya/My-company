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
        color: "#52525b" // zinc-600
      },
      {
        opacity: 1,
        color: "#ffffff", // white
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
      className="relative min-h-[80vh] flex items-center justify-center bg-black px-6 py-32 select-none border-y border-zinc-900/60 overflow-hidden"
    >
      {/* Background soft lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[30%] bg-violet-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <span className="text-[10px] font-black tracking-widest text-violet-500 uppercase block mb-8">
          Core philosophy
        </span>
        <h2
          ref={textRef}
          className="text-2xl sm:text-5xl font-black leading-relaxed sm:leading-loose tracking-wide uppercase text-zinc-600"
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
