"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Cpu, Eye, Radio, Sparkles } from "lucide-react";

function TiltCard({ 
  title, 
  category, 
  description, 
  icon, 
  accent 
}: { 
  title: string; 
  category: string; 
  description: string; 
  icon: React.ReactNode; 
  accent: string;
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
      className="relative h-[380px] rounded-3xl border border-white/5 bg-zinc-950/40 backdrop-blur-md p-8 flex flex-col justify-between overflow-hidden group cursor-none hover:border-white/10 transition-colors duration-500"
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
        className="absolute inset-0 opacity-0 group-hover:opacity-15 blur-[50px] pointer-events-none transition-opacity duration-500"
      />

      {/* Grid Pattern in Card */}
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Card Header (Category & Icon) */}
      <div className="flex justify-between items-start" style={{ transform: "translateZ(30px)" }}>
        <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">
          {category}
        </span>
        <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-zinc-300 group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
      </div>

      {/* Card Footer (Title & Description) */}
      <div className="flex flex-col gap-3" style={{ transform: "translateZ(50px)" }}>
        <h4 className="text-2xl font-black text-white group-hover:text-violet-300 transition-colors">
          {title}
        </h4>
        <p className="text-zinc-400 text-sm leading-relaxed font-light">
          {description}
        </p>
        
        <div className="w-10 h-10 rounded-full border border-white/5 flex items-center justify-center bg-white/5 mt-2 group-hover:bg-white group-hover:text-black transition-all duration-500">
          <Eye size={16} className="group-hover:rotate-12 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export default function InteractiveCards() {
  const capabilities = [
    {
      title: "Generative Systems",
      category: "Simulation",
      description: "Harnessing real-time math inputs to model physics-based dynamics, responsive fields, and gravity grids.",
      icon: <Sparkles size={22} />,
      accent: "rgba(139, 92, 246, 0.4)", // violet
    },
    {
      title: "Kinetic Layouts",
      category: "Interaction",
      description: "Developing smooth UI models where components respond to gravity, inertial velocity, and spring tension.",
      icon: <Cpu size={22} />,
      accent: "rgba(6, 182, 212, 0.4)", // cyan
    },
    {
      title: "Spatial Sound",
      category: "Audiovisual",
      description: "Synthesizing immersive background frequencies synchronized directly to user scrolling speeds and mouse gestures.",
      icon: <Radio size={22} />,
      accent: "rgba(244, 63, 94, 0.4)", // rose
    },
  ];

  return (
    <section id="lab" className="relative bg-black px-6 py-32 overflow-hidden border-b border-zinc-900/60">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto flex flex-col gap-16 relative z-10">
        <div className="max-w-2xl">
          <span className="text-[10px] font-black tracking-widest text-cyan-400 uppercase block mb-4">
            Interactive playground
          </span>
          <h3 className="text-4xl md:text-6xl font-black text-white leading-[1.1] uppercase">
            3D SPATIAL KINETICS
          </h3>
          <p className="text-zinc-400 mt-4 text-sm leading-relaxed">
            Move your mouse over the cards below. Our 3D spring transformation calculations dynamically map coordinates to smooth rotational physics and fluid specular highlight reflections.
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
            />
          ))}
        </div>
      </div>
    </section>
  );
}
