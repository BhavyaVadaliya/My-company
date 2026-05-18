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
      title: "Nexus Cloud Platform",
      category: "Cloud Infrastructure",
      categoryColor: "text-[#0d6852]",
      themeColor: "#0d6852",
      icon: <Layers className="text-[#0d6852]" size={28} />,
      gradient: "from-[#0d6852]/5 to-zinc-100",
      description: "Automated Kubernetes cluster orchestrators and multi-cloud load managers with fail-safe visual mapping.",
    },
    {
      id: "02",
      title: "Apex Routing Engine",
      category: "Enterprise Security",
      categoryColor: "text-[#1c2582]",
      themeColor: "#1c2582",
      icon: <Compass className="text-[#1c2582]" size={28} />,
      gradient: "from-[#1c2582]/5 to-zinc-100",
      description: "Real-time edge transactions router executing end-to-end TLS encryption with sub-10ms redirection.",
    },
    {
      id: "03",
      title: "Sentinel Edge Firewall",
      category: "Autonomous Defense",
      categoryColor: "text-[#0d6852]",
      themeColor: "#0d6852",
      icon: <Zap className="text-[#0d6852]" size={28} />,
      gradient: "from-[#0d6852]/5 to-zinc-100",
      description: "Threat vector scanning and automated DDoS mitigation pathways protecting core databases and global API endpoints.",
    },
    {
      id: "04",
      title: "Syncra Core Ledger",
      category: "Cognitive Database",
      categoryColor: "text-[#1c2582]",
      themeColor: "#1c2582",
      icon: <Code className="text-[#1c2582]" size={28} />,
      gradient: "from-[#1c2582]/5 to-zinc-100",
      description: "Ultra-high-throughput financial database engines running automated state reconciliation under SOC2 safeguards.",
    },
  ];

  return (
    <section 
      ref={containerRef} 
      id="showcase" 
      className="relative bg-[#f4f4f0] overflow-hidden border-b border-zinc-200/60"
    >
      {/* Horizontal Scroll Track */}
      <div 
        ref={trackRef} 
        className="flex items-center h-screen w-max px-[10vw] gap-[8vw]"
      >
        {/* Intro Slide */}
        <div className="w-[80vw] sm:w-[350px] flex flex-col justify-center shrink-0">
          <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase mb-4 font-mono">
            Systems Showcase
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-zinc-900 leading-[1.1] uppercase">
            Core <br />
            Platforms
          </h3>
          <p className="text-zinc-550 mt-6 text-xs leading-relaxed">
            Scroll horizontally to inspect our high-value cloud, security, and database integration platforms currently deployed globally.
          </p>
        </div>

        {/* Project Cards */}
        {projects.map((project) => (
          <div
            key={project.id}
            className="w-[85vw] sm:w-[450px] h-[55vh] rounded-3xl p-8 flex flex-col justify-between relative overflow-hidden group shrink-0 border border-zinc-200/80 bg-white/70 backdrop-blur-md cursor-none"
            data-cursor="drag"
            data-cursor-text="DRAG"
          >
            {/* Ambient Background Gradient (glows on hover) */}
            <div className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none`} />
            
            {/* Top Row */}
            <div className="flex justify-between items-start relative z-10">
              <div className="p-4 bg-zinc-50 rounded-2xl border border-zinc-200 group-hover:scale-110 transition-all duration-500 group-hover:bg-white">
                {project.icon}
              </div>
              <span className="text-6xl font-black tracking-tight text-zinc-200/40 select-none transition-all duration-500 group-hover:text-zinc-200/60 font-mono">
                {project.id}
              </span>
            </div>

            {/* Bottom Row */}
            <div className="flex flex-col gap-4 relative z-10">
              <div>
                <span className={`text-xs font-bold uppercase tracking-widest ${project.categoryColor} font-mono`}>
                  {project.category}
                </span>
                <h4 className="text-2xl md:text-3xl font-black text-zinc-900 mt-1 transition-colors duration-300">
                  {project.title}
                </h4>
              </div>
              <p className="text-zinc-500 text-xs leading-relaxed font-light">
                {project.description}
              </p>
              
              <div className="flex items-center gap-2 text-zinc-800 font-bold text-[10px] uppercase tracking-wider mt-2 transition-all duration-300 group-hover:text-zinc-900 font-mono">
                <span>Explore Platform</span>
                <Eye size={12} style={{ color: project.themeColor }} className="transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </div>
        ))}

        {/* Outro Slide */}
        <div className="w-[80vw] sm:w-[350px] flex flex-col justify-center shrink-0 pr-[10vw]">
          <h3 className="text-4xl md:text-5xl font-black text-zinc-900 leading-[1.1] uppercase">
            Scale <br />
            Beyond.
          </h3>
          <p className="text-zinc-550 mt-6 text-xs leading-relaxed">
            Our systems are architected to support high-throughput corporate demands with automatic failovers.
          </p>
        </div>
      </div>
    </section>
  );
}
