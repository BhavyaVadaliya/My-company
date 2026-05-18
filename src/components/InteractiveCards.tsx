"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Cpu, Eye, Radio, Sparkles } from "lucide-react";

function TiltCard({ 
  title, 
  category, 
  description, 
  icon, 
  accent,
  themeColor
}: { 
  title: string; 
  category: string; 
  description: string; 
  icon: React.ReactNode; 
  accent: string;
  themeColor: string;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Mouse positions inside card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Transform coordinates to degree rotations (e.g. max 15deg)
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, -15]), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { damping: 25, stiffness: 200 });

  // Shine position transforms
  const sheenX = useTransform(mouseX, [-0.5, 0.5], ["200%", "-100%"]);
  const sheenY = useTransform(mouseY, [-0.5, 0.5], ["200%", "-100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Normalize coordinates from -0.5 to 0.5
    const width = rect.width;
    const height = rect.height;
    const x = (e.clientX - rect.left) / width - 0.5;
    const y = (e.clientY - rect.top) / height - 0.5;

    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="relative h-[380px] rounded-3xl border border-zinc-200/80 bg-white/70 backdrop-blur-md p-8 flex flex-col justify-between overflow-hidden group cursor-none hover:border-zinc-300 transition-colors duration-500"
      data-cursor="hover"
      data-cursor-text="TILT"
    >
      {/* 3D Glossy reflection layer */}
      <motion.div 
        style={{
          background: `radial-gradient(circle at center, ${accent} 0%, transparent 80%)`,
          x: sheenX,
          y: sheenY,
        }}
        className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-[40px] pointer-events-none transition-opacity duration-500"
      />

      {/* Grid Pattern inside Card */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(0,0,0,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Card Header (Category & Icon) */}
      <div className="flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
          {category}
        </span>
        <div className="p-3 bg-zinc-50 border border-zinc-200 rounded-xl text-zinc-650 group-hover:bg-white group-hover:text-zinc-900 transition-colors duration-300">
          {icon}
        </div>
      </div>

      {/* Card Footer (Title & Description) */}
      <div className="flex flex-col gap-3" style={{ transform: "translateZ(50px)" }}>
        <h4 
          className="text-2xl font-black text-zinc-900 group-hover:text-zinc-950 transition-colors"
        >
          {title}
        </h4>
        <p className="text-zinc-500 text-sm leading-relaxed font-light">
          {description}
        </p>
        
        <div 
          style={{ transitionDuration: "500ms" }}
          className="w-10 h-10 rounded-full border border-zinc-200 flex items-center justify-center bg-zinc-50 mt-2 group-hover:bg-zinc-900 group-hover:text-white transition-all"
        >
          <Eye size={16} className="group-hover:rotate-12 transition-transform" style={{ color: themeColor }} />
        </div>
      </div>
    </motion.div>
  );
}

export default function InteractiveCards() {
  const capabilities = [
    {
      title: "Cloud Scale Infrastructure",
      category: "Orchestration",
      description: "Deploying secure Kubernetes grids, automated multi-cloud clusters, and high-performance server grids for real-time scale.",
      icon: <Sparkles size={22} className="text-[#0d6852]" />,
      accent: "rgba(13, 104, 82, 0.08)", // emerald sage glow
      themeColor: "#0d6852",
    },
    {
      title: "Zero-Trust Security",
      category: "Compliance",
      description: "Architecting end-to-end encrypted tunnels, SSO controls, dynamic access management, and automated SOC2 safeguards.",
      icon: <Cpu size={22} className="text-[#1c2582]" />,
      accent: "rgba(28, 37, 130, 0.08)", // indigo glow
      themeColor: "#1c2582",
    },
    {
      title: "Analytical Intelligence",
      category: "Computation",
      description: "Integrating scalable machine learning pipelines, secure vector search engines, and real-time database flow optimizations.",
      icon: <Radio size={22} className="text-[#0d6852]" />,
      accent: "rgba(13, 104, 82, 0.08)", // emerald sage glow
      themeColor: "#0d6852",
    },
  ];

  return (
    <section id="lab" className="relative bg-[#fafaf9] px-6 py-32 overflow-hidden border-b border-zinc-200/60">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#0d6852]/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="max-w-2xl">
          <span className="text-[10px] font-black tracking-widest text-[#0d6852] uppercase block mb-4 font-mono">
            Enterprise Systems
          </span>
          <h3 className="text-4xl md:text-5xl font-black text-zinc-900 leading-[1.1] uppercase">
            Core Capabilities
          </h3>
          <p className="text-zinc-550 mt-4 text-xs leading-relaxed">
            Our core capabilities represent the pillars of enterprise-grade IT infrastructure: globally scalable architectures, bulletproof compliance security, and advanced logical computation.
          </p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {capabilities.map((cap) => (
            <TiltCard
              key={cap.title}
              title={cap.title}
              category={cap.category}
              description={cap.description}
              icon={cap.icon}
              accent={cap.accent}
              themeColor={cap.themeColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
