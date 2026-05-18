"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Database, Cpu, Network } from "lucide-react";

export default function InteractiveShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);

  // Layout Text Refs
  const stepNumberRef = useRef<HTMLSpanElement>(null);
  const stepTitleRef = useRef<HTMLHeadingElement>(null);
  const stepDescRef = useRef<HTMLParagraphElement>(null);
  const stepIconContainerRef = useRef<HTMLDivElement>(null);

  // SVG Artwork Refs
  const mainSvgRef = useRef<SVGSVGElement>(null);
  const edgeGroupRef = useRef<SVGGElement>(null);
  const computeGroupRef = useRef<SVGGElement>(null);
  const shieldGroupRef = useRef<SVGGElement>(null);

  // Ingestion laser paths
  const laser1Ref = useRef<SVGPathElement>(null);
  const laser2Ref = useRef<SVGPathElement>(null);
  const laser3Ref = useRef<SVGPathElement>(null);
  const laserPulse1Ref = useRef<SVGCircleElement>(null);
  const laserPulse2Ref = useRef<SVGCircleElement>(null);
  const laserPulse3Ref = useRef<SVGCircleElement>(null);

  // Compute database gears & concentric rings
  const ringOuterRef = useRef<SVGCircleElement>(null);
  const ringMiddleRef = useRef<SVGCircleElement>(null);
  const ringInnerRef = useRef<SVGCircleElement>(null);
  const gearCenterRef = useRef<SVGGElement>(null);

  // Shield grid lines
  const shieldCoreRef = useRef<SVGGElement>(null);
  const shieldHexRef = useRef<SVGPolygonElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !stickyRef.current) return;

    // 1. Initial State configurations
    gsap.set(computeGroupRef.current, { opacity: 0, scale: 0.85, transformOrigin: "400px 250px" });
    gsap.set(shieldGroupRef.current, { opacity: 0, scale: 0.85, transformOrigin: "400px 250px" });

    // Set laser paths draw-in dash offsets
    const lasers = [laser1Ref.current, laser2Ref.current, laser3Ref.current];
    lasers.forEach((laser) => {
      if (laser) {
        const len = laser.getTotalLength();
        gsap.set(laser, { strokeDasharray: len, strokeDashoffset: len });
      }
    });

    // 2. Coordinated GSAP Pinning Scrub Timeline
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2, // Ultra-damped physical scroll transition
        invalidateOnRefresh: true,
      },
    });

    // --- PHASE 1 to PHASE 2 (Scroll 0% to 45%) ---
    // Draw laser lines and shoot ingestion data pulses
    tl.to([laser1Ref.current, laser2Ref.current, laser3Ref.current], { strokeDashoffset: 0, ease: "power1.inOut" }, 0);

    if (laserPulse1Ref.current && laser1Ref.current) {
      tl.to(laserPulse1Ref.current, {
        motionPath: {
          path: laser1Ref.current,
          align: laser1Ref.current,
          autoRotate: true,
        },
        opacity: 1,
        ease: "none",
      }, 0);
    }
    if (laserPulse2Ref.current && laser2Ref.current) {
      tl.to(laserPulse2Ref.current, {
        motionPath: {
          path: laser2Ref.current,
          align: laser2Ref.current,
          autoRotate: true,
        },
        opacity: 1,
        ease: "none",
      }, 0);
    }
    if (laserPulse3Ref.current && laser3Ref.current) {
      tl.to(laserPulse3Ref.current, {
        motionPath: {
          path: laser3Ref.current,
          align: laser3Ref.current,
          autoRotate: true,
        },
        opacity: 1,
        ease: "none",
      }, 0);
    }
      
      // Interpolate Text to Step 2
      tl.to(stepNumberRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.3)
      .to(stepTitleRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.3)
      .to(stepDescRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.3)
      .call(() => {
        if (stepNumberRef.current && stepTitleRef.current && stepDescRef.current) {
          stepNumberRef.current.textContent = "02";
          stepTitleRef.current.textContent = "Distributed Compute";
          stepDescRef.current.textContent = "Cognitive engine shards process incoming transaction payloads, executing real-time logic pipelines and massive multi-cloud load partitioning.";
        }
      }, [], 0.35)
      .to(stepNumberRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.38)
      .to(stepTitleRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.38)
      .to(stepDescRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.38)

      // Transition SVG from Edge Map to Compute database rings
      .to(edgeGroupRef.current, { opacity: 0.08, scale: 0.9, duration: 0.3 }, 0.25)
      .to(computeGroupRef.current, { opacity: 1, scale: 1, duration: 0.35, ease: "power2.out" }, 0.3)
      
      // Rotate concentric databases and gears
      .to(ringOuterRef.current, { rotation: 360, transformOrigin: "400px 250px", ease: "none" }, 0.3)
      .to(ringMiddleRef.current, { rotation: -360, transformOrigin: "400px 250px", ease: "none" }, 0.3)
      .to(ringInnerRef.current, { rotation: 180, transformOrigin: "400px 250px", ease: "none" }, 0.3)
      .to(gearCenterRef.current, { rotation: 360, transformOrigin: "400px 250px", ease: "none" }, 0.3);

    // --- PHASE 2 to PHASE 3 (Scroll 45% to 100%) ---
    tl.to(computeGroupRef.current, { opacity: 0.12, scale: 0.95, duration: 0.3 }, 0.65)
      .to(edgeGroupRef.current, { opacity: 0, duration: 0.2 }, 0.65)

      // Interpolate Text to Step 3
      .to(stepNumberRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.68)
      .to(stepTitleRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.68)
      .to(stepDescRef.current, { opacity: 0, y: -10, duration: 0.1 }, 0.68)
      .call(() => {
        if (stepNumberRef.current && stepTitleRef.current && stepDescRef.current) {
          stepNumberRef.current.textContent = "03";
          stepTitleRef.current.textContent = "Zero-Trust Shield";
          stepDescRef.current.textContent = "Every transaction stream is audited by autonomous zero-trust gatekeepers, securing instant SOC2 end-to-end encryption at the network edge.";
        }
      }, [], 0.72)
      .to(stepNumberRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.75)
      .to(stepTitleRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.75)
      .to(stepDescRef.current, { opacity: 1, y: 0, duration: 0.15 }, 0.75)

      // Transition SVG to Shield Protection
      .to(shieldGroupRef.current, { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.2)" }, 0.68)
      
      // Animate Shield core pulse and hexagonal outlines
      .to(shieldCoreRef.current, { scale: 1.1, repeat: 1, yoyo: true, duration: 0.2, transformOrigin: "400px 250px" }, 0.75)
      .to(shieldHexRef.current, { strokeDashoffset: 0, duration: 0.3 }, 0.7);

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
      id="systems-showcase"
      className="relative h-[300vh] bg-[#faf9f5] text-[#1a1d20] border-b border-zinc-200/60 overflow-hidden"
    >
      {/* Pinned Sticky wrapper */}
      <div
        ref={stickyRef}
        className="sticky top-0 w-full h-screen flex items-center justify-between py-20 px-12 max-w-7xl mx-auto z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center w-full">
          
          {/* Left Column: Premium Editorial Content */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-center text-left">
            <div className="flex items-center gap-3">
              <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase font-mono bg-[#e5ece9] px-2.5 py-1 rounded-md">
                Systems
              </span>
              <span ref={stepNumberRef} className="font-mono text-xs font-black text-zinc-400">
                01
              </span>
            </div>
            
            <h3 
              ref={stepTitleRef}
              className="text-4xl md:text-5xl font-black tracking-tight text-zinc-900 uppercase leading-[1.08] transition-all duration-300"
            >
              Edge Platform
            </h3>
            
            <p 
              ref={stepDescRef}
              className="text-zinc-550 text-xs md:text-sm leading-relaxed tracking-wide font-light transition-all duration-300 max-w-sm"
            >
              Antigravity operates 240 edge points of presence across six continents, routing global API requests with secure zero-latency failover routing paths.
            </p>

            {/* Static clean divider line */}
            <div className="w-16 h-[1.5px] bg-[#0d6852] mt-2" />
          </div>

          {/* Right Column: Dynamic Architectural Canvas */}
          <div className="lg:col-span-7 flex justify-center items-center w-full">
            
            {/* Immersive Vector Slate Deck */}
            <div className="relative w-full max-w-[620px] aspect-video rounded-3xl border border-zinc-200/80 bg-white/70 backdrop-blur-xl shadow-xl p-6 flex items-center justify-center overflow-hidden cursor-none"
                 data-cursor="drag"
                 data-cursor-text="SCRUB"
            >
              {/* Specular golden sandstone glow */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white via-zinc-150/10 to-transparent pointer-events-none" />

              {/* UNIFIED COORDINATE MATRIX: 800 x 500 */}
              <svg 
                ref={mainSvgRef}
                className="w-full h-full" 
                viewBox="0 0 800 500" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* --- PHASE 1: EDGE NETWORK GRAPH --- */}
                <g ref={edgeGroupRef}>
                  {/* Abstract clean world coordinates */}
                  {/* North America node group */}
                  <circle cx="180" cy="160" r="4" fill="#d4d4d8" />
                  <circle cx="180" cy="160" r="10" stroke="#0d6852" strokeWidth="0.8" strokeDasharray="2 2" className="animate-pulse" />
                  
                  {/* Europe node group */}
                  <circle cx="420" cy="140" r="4" fill="#d4d4d8" />
                  
                  {/* South America node group */}
                  <circle cx="280" cy="340" r="4" fill="#d4d4d8" />
                  
                  {/* Asia / Hub node group */}
                  <circle cx="580" cy="200" r="4" fill="#d4d4d8" />

                  {/* Central Enterprise Core Hub */}
                  <rect x="382" y="232" width="36" height="36" rx="8" fill="white" stroke="#e4e4e7" strokeWidth="1.5" />
                  <circle cx="400" cy="250" r="5" fill="#0d6852" />

                  {/* Ingestion Laser Tracks from nodes to central hub */}
                  <path ref={laser1Ref} d="M 180,160 Q 280,180 382,238" stroke="#0d6852" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
                  <path ref={laser2Ref} d="M 420,140 Q 430,200 405,232" stroke="#0d6852" strokeWidth="1.5" fill="none" />
                  <path ref={laser3Ref} d="M 280,340 Q 320,290 384,264" stroke="#0d6852" strokeWidth="1.5" fill="none" />

                  {/* Laser Pulses */}
                  <circle ref={laserPulse1Ref} r="4" fill="#0d6852" opacity="0" />
                  <circle ref={laserPulse2Ref} r="4" fill="#0d6852" opacity="0" />
                  <circle ref={laserPulse3Ref} r="4" fill="#0d6852" opacity="0" />
                </g>

                {/* --- PHASE 2: DISTRIBUTED COMPUTE RING MATRIX --- */}
                <g ref={computeGroupRef}>
                  {/* Concentric database track rings */}
                  <circle 
                    ref={ringOuterRef} 
                    cx="400" 
                    cy="250" 
                    r="120" 
                    stroke="#e4e4e7" 
                    strokeWidth="1.5" 
                    strokeDasharray="10 15" 
                    fill="none" 
                  />
                  <circle 
                    ref={ringMiddleRef} 
                    cx="400" 
                    cy="250" 
                    r="85" 
                    stroke="#1c2582" 
                    strokeWidth="1" 
                    strokeDasharray="4 6" 
                    fill="none" 
                    opacity="0.6"
                  />
                  <circle 
                    ref={ringInnerRef} 
                    cx="400" 
                    cy="250" 
                    r="55" 
                    stroke="#e4e4e7" 
                    strokeWidth="1.5" 
                    strokeDasharray="3 3" 
                    fill="none" 
                  />

                  {/* Rotating Server Nodes on outer tracks */}
                  <circle cx="280" cy="250" r="5" fill="#1c2582" />
                  <circle cx="520" cy="250" r="5" fill="#1c2582" />
                  
                  {/* Central Compilation Gear */}
                  <g ref={gearCenterRef} transform="translate(400, 250)" stroke="#1a1d20" strokeWidth="2.2" strokeLinecap="round" fill="none">
                    <circle cx="0" cy="0" r="6" />
                    <path d="M 0,-16 L 0,-10 M 0,10 L 0,16 M -16,0 L -10,0 M 10,0 L 16,0 M -11.3,-11.3 L -7,-7 M 7,7 L 11.3,11.3 M -11.3,11.3 L -7,7 M 7,-7 L 11.3,-11.3" />
                  </g>
                </g>

                {/* --- PHASE 3: ZERO-TRUST SHIELD PROTECTION --- */}
                <g ref={shieldGroupRef}>
                  {/* Secure Octagon grid shield */}
                  <polygon 
                    ref={shieldHexRef}
                    points="400,100 506,144 550,250 506,356 400,400 294,356 250,250 294,144" 
                    stroke="#1c2582" 
                    strokeWidth="2.5" 
                    fill="none"
                    strokeDasharray="1000"
                    strokeDashoffset="1000"
                  />

                  {/* Hexagonal Inner Lattice */}
                  <g stroke="#e4e4e7" strokeWidth="0.8" fill="none" opacity="0.4">
                    <line x1="250" y1="250" x2="550" y2="250" />
                    <line x1="400" y1="100" x2="400" y2="400" />
                    <line x1="294" y1="144" x2="506" y2="356" />
                    <line x1="294" y1="356" x2="506" y2="144" />
                  </g>

                  {/* Core security server chip */}
                  <g ref={shieldCoreRef} transform="translate(400, 250)">
                    <rect x="-24" y="-24" width="48" height="48" rx="10" fill="white" stroke="#1c2582" strokeWidth="2" />
                    <circle cx="0" cy="0" r="16" fill="#1c2582" opacity="0.1" />
                    {/* Glowing shield pad locks */}
                    <rect x="-6" y="-3" width="12" height="9" rx="2" fill="#1c2582" stroke="none" />
                    <path d="M -4,-3 V -7 C -4,-9 -2,-10 0,-10 C 2,-10 4,-9 4,-7 V -3" stroke="#1c2582" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                  </g>
                </g>

              </svg>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
