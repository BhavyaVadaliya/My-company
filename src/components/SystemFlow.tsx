"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play } from "lucide-react";

export default function SystemFlow() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  
  // Unified SVG Canvas elements
  const svgLine1Ref = useRef<SVGPathElement>(null);
  const svgLine2Ref = useRef<SVGPathElement>(null);
  const pulse1Ref = useRef<SVGCircleElement>(null);
  const pulse2Ref = useRef<SVGCircleElement>(null);
  const coreGearRef = useRef<SVGGElement>(null);
  
  // SVG Card Backgrounds & Node Groups for perfect responsive alignment
  const node1RectRef = useRef<SVGRectElement>(null);
  const node2RectRef = useRef<SVGRectElement>(null);
  const node3RectRef = useRef<SVGRectElement>(null);
  const node2GroupRef = useRef<SVGGElement>(null);
  const node3GroupRef = useRef<SVGGElement>(null);
  
  // Blinking Server lights
  const serverLight1Ref = useRef<SVGCircleElement>(null);
  const serverLight2Ref = useRef<SVGCircleElement>(null);
  const serverLight3Ref = useRef<SVGCircleElement>(null);

  // Video progress and dynamic labels
  const frameTextRef = useRef<HTMLSpanElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);

  // Output node chart bar elements
  const chartBar1Ref = useRef<SVGRectElement>(null);
  const chartBar2Ref = useRef<SVGRectElement>(null);
  const chartBar3Ref = useRef<SVGRectElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !stickyRef.current) return;

    const path1 = svgLine1Ref.current;
    const path2 = svgLine2Ref.current;

    let path1Length = 0;
    let path2Length = 0;

    if (path1) {
      path1Length = path1.getTotalLength();
      gsap.set(path1, { strokeDasharray: path1Length, strokeDashoffset: path1Length });
    }
    if (path2) {
      path2Length = path2.getTotalLength();
      gsap.set(path2, { strokeDasharray: path2Length, strokeDashoffset: path2Length });
    }

    // Set initial scales and opacity of groups inside the unified vector canvas
    gsap.set(node2GroupRef.current, { scale: 0.85, opacity: 0.25, transformOrigin: "250px 110px" });
    gsap.set(node3GroupRef.current, { scale: 0.85, opacity: 0.25, transformOrigin: "440px 110px" });
    
    // Set initial chart bar scale using coordinate base
    gsap.set([chartBar1Ref.current, chartBar2Ref.current, chartBar3Ref.current], { scaleY: 0, transformOrigin: "bottom" });

    // Timeline hooked to scroll trigger
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2, // Damped scrub for absolute smoothness
        invalidateOnRefresh: true,
      },
    });

    // 1. Stage 1: Draw Cable 1, blink Node 1 servers, and shoot Pulse 1
    tl.to(path1, { strokeDashoffset: 0, ease: "power1.inOut" }, 0)
      .to(pulse1Ref.current, {
        motionPath: {
          path: path1 as any,
          align: path1 as any,
          autoRotate: true,
        },
        opacity: 1,
        ease: "none",
      }, 0)
      .to(node1RectRef.current, { stroke: "#0d6852", strokeWidth: 2, ease: "power1.out" }, 0)
      .to([serverLight1Ref.current, serverLight2Ref.current, serverLight3Ref.current], { fill: "#0d6852", stagger: 0.05 }, 0);

    // 2. Stage 2: Zoom & light up Node 2 compilation database, spin gears
    tl.to(node2GroupRef.current, { scale: 1, opacity: 1, ease: "power2.out" }, 0.2)
      .to(coreGearRef.current, { rotation: 360, transformOrigin: "50% 50%", ease: "none" }, 0.2)
      .to(node1RectRef.current, { stroke: "#e4e4e7", strokeWidth: 1.5, ease: "power1.out" }, 0.35)
      .to(node2RectRef.current, { stroke: "#0d6852", strokeWidth: 2, ease: "power1.out" }, 0.3);

    // 3. Stage 3: Draw Cable 2 to deliver interface packages, fly Pulse 2
    tl.to(path2, { strokeDashoffset: 0, ease: "power1.inOut" }, 0.4)
      .to(pulse2Ref.current, {
        motionPath: {
          path: path2 as any,
          align: path2 as any,
          autoRotate: true,
        },
        opacity: 1,
        ease: "none",
      }, 0.4);

    // 4. Stage 4: Light up Node 3 interface, rise output charts
    tl.to(node3GroupRef.current, { scale: 1, opacity: 1, ease: "power2.out" }, 0.55)
      .to(chartBar1Ref.current, { scaleY: 1, ease: "back.out(1.5)" }, 0.55)
      .to(chartBar2Ref.current, { scaleY: 1, ease: "back.out(1.5)" }, 0.62)
      .to(chartBar3Ref.current, { scaleY: 1, ease: "back.out(1.5)" }, 0.68)
      .to(node2RectRef.current, { stroke: "#e4e4e7", strokeWidth: 1.5, ease: "power1.out" }, 0.6)
      .to(node3RectRef.current, { stroke: "#1c2582", strokeWidth: 2, ease: "power1.out" }, 0.68);

    // 5. Video Playhead timeline bar progression
    tl.to(playheadRef.current, { width: "100%", ease: "none" }, 0);

    // Frame counter digit system (Frame 0 to 240)
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        if (frameTextRef.current) {
          const currentFrame = Math.floor(self.progress * 240);
          const formattedFrame = String(currentFrame).padStart(4, "0");
          frameTextRef.current.textContent = `FRAME: ${formattedFrame} / 0240`;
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

  return (
    <section
      ref={containerRef}
      id="process"
      className="relative h-[200vh] bg-[#faf9f5] text-[#1a1d20] border-b border-zinc-200/60 overflow-hidden"
    >
      {/* Blueprint outline background element to remove empty space */}
      <div className="absolute right-0 bottom-10 select-none pointer-events-none text-zinc-900/[0.012] font-black text-[25vw] uppercase leading-none z-0">
        FLOW
      </div>

      {/* Pinned Layout Stack */}
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-screen flex items-center py-20 px-6 max-w-7xl mx-auto z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          
          {/* Left Column: Process Information */}
          <div className="lg:col-span-5 flex flex-col gap-8 justify-center">
            <div>
              <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase block mb-3 font-mono">
                System Mechanics
              </span>
              <h3 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 uppercase leading-[1.08]">
                SCROLL-SYNCED <br />
                SYSTEM PIPELINE
              </h3>
              <p className="text-zinc-500 mt-4 text-sm leading-relaxed">
                Scroll down to witness a full system data request play out. Observe how every single drawing path, spinning mechanical gear, and charting scale operates strictly synchronized to your mouse scroll speed—reversing instantly when you scroll back up.
              </p>
            </div>

            {/* Stage Steps */}
            <div className="flex flex-col gap-6">
              {/* Step 1 */}
              <div className="flex gap-4 items-start group">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#e5ece9] text-[#0d6852] text-xs font-black shrink-0 font-mono">
                  1
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">Secure Client Ingestion</h4>
                  <p className="text-zinc-500 text-xs mt-1 leading-normal">
                    Initial ingestion node maps secure client request packages and triggers linear network data cables.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex gap-4 items-start group">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#e8e9f5] text-[#1c2582] text-xs font-black shrink-0 font-mono">
                  2
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">Core Analytical Compilation</h4>
                  <p className="text-zinc-500 text-xs mt-1 leading-normal">
                    Central database node spins analytical micro-engines to process payload metrics and distribute streams.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex gap-4 items-start group">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-[#f6eae5] text-[#b35a38] text-xs font-black shrink-0 font-mono">
                  3
                </div>
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">Dynamic Interface Delivery</h4>
                  <p className="text-zinc-500 text-xs mt-1 leading-normal">
                    Output delivery node inflates final bar-chart visualizations and fires successful status indicators.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Unified Vector Canvas player */}
          <div className="lg:col-span-7 flex justify-center w-full">
            
            {/* Elegant glassmorphic video deck */}
            <div className="relative w-full max-w-[550px] aspect-video sm:h-[350px] rounded-3xl border border-zinc-200/80 bg-white/70 backdrop-blur-xl shadow-xl p-4 flex flex-col justify-between overflow-hidden cursor-none"
                 data-cursor="drag"
                 data-cursor-text="SCRUB"
            >
              {/* SPECULAR gold-sandstone shine */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white via-zinc-150/15 to-transparent pointer-events-none" />

              {/* Monitor window header */}
              <div className="relative z-10 flex justify-between items-center w-full bg-zinc-100/80 border border-zinc-200/50 px-3 py-1.5 rounded-xl">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-300" />
                  <span className="w-2 h-2 rounded-full bg-zinc-300" />
                  <span className="w-2 h-2 rounded-full bg-zinc-300" />
                </div>
                <span ref={frameTextRef} className="text-[9px] font-black tracking-widest text-zinc-500 uppercase select-none font-mono">
                  FRAME: 0000 / 0240
                </span>
                <Play size={10} className="text-zinc-400 fill-zinc-400" />
              </div>

              {/* UNIFIED VECTOR CANVAS: Guarantees 100% responsive center alignment */}
              <div className="relative flex-1 w-full flex items-center justify-center py-2 z-10">
                <svg className="w-full h-full" viewBox="0 0 500 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                  
                  {/* Cables Paths inside coordinate space */}
                  {/* Cable 1 Path */}
                  <path
                    ref={svgLine1Ref}
                    d="M 95,110 C 135,110 175,110 215,110"
                    stroke="#0d6852"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="5 5"
                  />
                  {/* Cable 2 Path */}
                  <path
                    ref={svgLine2Ref}
                    d="M 285,110 C 325,110 365,110 405,110"
                    stroke="#1c2582"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  
                  {/* Cable 1 Motion Pulse */}
                  <circle
                    ref={pulse1Ref}
                    r="4.5"
                    fill="#0d6852"
                    opacity="0"
                  />
                  
                  {/* Cable 2 Motion Pulse */}
                  <circle
                    ref={pulse2Ref}
                    r="4.5"
                    fill="#1c2582"
                    opacity="0"
                  />

                  {/* Node 1: Client Ingestion Server Stack */}
                  <g>
                    <rect
                      ref={node1RectRef}
                      x="25"
                      y="75"
                      width="70"
                      height="70"
                      rx="18"
                      fill="white"
                      stroke="#e4e4e7"
                      strokeWidth="1.5"
                      className="transition-shadow duration-300"
                    />
                    {/* Server details */}
                    <g transform="translate(42, 91)" stroke="#71717a" strokeWidth="1.5" fill="none">
                      <rect x="0" y="0" width="36" height="8" rx="2.5" fill="white" stroke="#e4e4e7" />
                      <circle ref={serverLight1Ref} cx="6" cy="4" r="1.5" fill="#d4d4d8" stroke="none" />
                      <rect x="0" y="13" width="36" height="8" rx="2.5" fill="white" stroke="#e4e4e7" />
                      <circle ref={serverLight2Ref} cx="6" cy="17" r="1.5" fill="#d4d4d8" stroke="none" />
                      <rect x="0" y="26" width="36" height="8" rx="2.5" fill="white" stroke="#e4e4e7" />
                      <circle ref={serverLight3Ref} cx="6" cy="30" r="1.5" fill="#d4d4d8" stroke="none" />
                    </g>
                  </g>

                  {/* Node 2: Central AI Processing Database */}
                  <g ref={node2GroupRef}>
                    <rect
                      ref={node2RectRef}
                      x="215"
                      y="75"
                      width="70"
                      height="70"
                      rx="18"
                      fill="white"
                      stroke="#e4e4e7"
                      strokeWidth="1.5"
                    />
                    {/* Rotating Gear vector */}
                    <g ref={coreGearRef} transform="translate(250, 110)" stroke="#1a1d20" strokeWidth="2.2" strokeLinecap="round" fill="none">
                      <circle cx="0" cy="0" r="5" />
                      <path d="M 0,-14 L 0,-9 M 0,9 L 0,14 M -14,0 L -9,0 M 9,0 L 14,0 M -10,-10 L -6.5,-6.5 M 6.5,6.5 L 10,10 M -10,10 L -6.5,6.5 M 6.5,-6.5 L 10,-10" />
                    </g>
                  </g>

                  {/* Node 3: Live Analytical Interface */}
                  <g ref={node3GroupRef}>
                    <rect
                      ref={node3RectRef}
                      x="405"
                      y="75"
                      width="70"
                      height="70"
                      rx="18"
                      fill="white"
                      stroke="#e4e4e7"
                      strokeWidth="1.5"
                    />
                    {/* Riser Chart Bars */}
                    <g transform="translate(421, 90)">
                      <rect ref={chartBar1Ref} x="0" y="10" width="8" height="30" rx="2" fill="#1c2582" />
                      <rect ref={chartBar2Ref} x="14" y="3" width="8" height="37" rx="2" fill="#0d6852" />
                      <rect ref={chartBar3Ref} x="28" y="17" width="8" height="23" rx="2" fill="#b35a38" />
                    </g>
                  </g>

                </svg>
              </div>

              {/* Progress Seek dock */}
              <div className="relative z-10 w-full bg-zinc-100/80 border border-zinc-200/50 p-3.5 rounded-xl flex flex-col gap-2">
                <div className="h-1 w-full bg-zinc-200 rounded-full overflow-hidden relative">
                  <div
                    ref={playheadRef}
                    className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0d6852] to-[#1c2582] w-[0%]"
                  />
                </div>
                <div className="flex justify-between items-center text-[8px] font-black text-zinc-500 uppercase font-mono">
                  <div className="flex items-center gap-2">
                    <Play size={10} className="text-[#0d6852] fill-[#0d6852]" />
                    <span>Scrub Sync Active</span>
                  </div>
                  <span>1080P / Unrestricted SVG Coordinates</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
