"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Code, Compass, Layers, Zap, Eye } from "lucide-react";

export default function HorizontalScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current || !trackRef.current) return;

    const track = trackRef.current;
    
    const getScrollAmount = () => {
      const trackWidth = track.scrollWidth;
      const windowWidth = window.innerWidth;
      return -(trackWidth - windowWidth);
    };

    const scrollTween = gsap.to(track, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        pin: true,
        scrub: 1,
        start: "top top",
        end: () => `+=${track.scrollWidth - window.innerWidth}`,
        invalidateOnRefresh: true,
      },
    });

    return () => {
      scrollTween.kill();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.vars.trigger === containerRef.current) {
          trigger.kill();
        }
      });
    };
  }, []);

  const projects = [
    {
      id: "01",
      title: "Nebula OS",
      category: "Creative Engineering",
      icon: <Layers className="text-violet-400" size={28} />,
      gradient: "from-violet-600/30 to-indigo-950/30",
      description: "A spatial operating system interface running fully in the browser with 120fps fluid simulation.",
    },
    {
      id: "02",
      title: "Aetherial Labs",
      category: "Brand Immersive",
      icon: <Compass className="text-cyan-400" size={28} />,
      gradient: "from-cyan-600/30 to-teal-950/30",
      description: "WebGL visualizers mapping global climate fluctuations through algorithmic sonic patterns.",
    },
    {
      id: "03",
      title: "Quantum Engine",
      category: "3D Animation",
      icon: <Zap className="text-amber-400" size={28} />,
      gradient: "from-amber-600/30 to-orange-950/30",
      description: "A physics engine built for lightning-fast DOM rendering and responsive particle fields.",
    },
    {
      id: "04",
      title: "Chronos",
      category: "Temporal UI",
      icon: <Code className="text-fuchsia-400" size={28} />,
      gradient: "from-fuchsia-600/30 to-pink-950/30",
      description: "A time-travel debugging system mapped to fluid scroll actions and history scrubbers.",
    },
  ];

  return (
    <section 
      ref={containerRef} 
      id="showcase" 
      className="relative bg-zinc-950 overflow-hidden border-b border-zinc-900/60"
    >
      {/* Horizontal Scroll Track */}
      <div 
        ref={trackRef} 
        className="flex items-center h-screen w-max px-[10vw] gap-[8vw]"
      >
        {/* Intro Slide */}
        <div className="w-[80vw] sm:w-[350px] flex flex-col justify-center shrink-0">
          <span className="text-[10px] font-black tracking-widest text-violet-500 uppercase mb-4">
            Curated Lab Works
          </span>
          <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] uppercase">
            FEEL <br />
            THE VELOCITY
          </h3>
          <p className="text-zinc-400 mt-6 text-sm leading-relaxed">
            Scroll down to slide through our experimental laboratory. Each project demonstrates our obsession with high-performance animations, fluid physics, and sleek mechanics.
          </p>
        </div>

        {/* Project Cards */}
        {projects.map((project) => (
          <div
            key={project.id}
            className="w-[85vw] sm:w-[450px] h-[55vh] rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group shrink-0 border border-white/5 bg-zinc-900/20 backdrop-blur-md cursor-none"
            data-cursor="drag"
            data-cursor-text="DRAG"
          >
            {/* Ambient Background Gradient (glows on hover) */}
            <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
            
            {/* Top Row */}
            <div className="flex justify-between items-start relative z-10">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group-hover:scale-110 transition-all duration-500 group-hover:border-violet-500/20 group-hover:bg-violet-950/20">
                {project.icon}
              </div>
              <span className="text-6xl font-black tracking-tight text-white/5 select-none transition-all duration-500 group-hover:text-white/10">
                {project.id}
              </span>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col gap-4 relative z-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                  {project.category}
                </span>
                <h4 className="text-2xl md:text-3xl font-black text-white mt-1 group-hover:text-violet-300 transition-colors duration-300">
                  {project.title}
                </h4>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed font-light">
                {project.description}
              </p>
              
              <div className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-wider mt-2 transition-all duration-300 group-hover:text-violet-400">
                <span>Inspect Experiment</span>
                <Eye size={14} className="text-violet-400 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        ))}

        {/* Outro Slide */}
        <div className="w-[80vw] sm:w-[350px] flex flex-col justify-center shrink-0 pr-[10vw]">
          <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] uppercase">
            END OF <br />
            ORBIT.
          </h3>
          <p className="text-zinc-400 mt-6 text-sm leading-relaxed">
            Ready to explore further? Continue scrolling to experience our interactive magnetic micro-interactions and physical layouts.
          </p>
        </div>
      </div>
    </section>
  );
}
