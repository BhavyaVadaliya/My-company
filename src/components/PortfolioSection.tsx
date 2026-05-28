"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const clients = [
  { img: "/clients/logo_charlotte.png",  name: "Charlotte Audio",     industry: "Media & Events",    accent: "#6366f1" },
  { img: "/clients/logo_nexatech.png",   name: "NexaTech Solutions",  industry: "IT Services",       accent: "#3b82f6" },
  { img: "/clients/logo_vitahealth.png", name: "VitaHealth Clinic",   industry: "Healthcare",        accent: "#10b981" },
  { img: "/clients/logo_peakfit.png",    name: "PeakFit Gym",         industry: "Fitness",           accent: "#f59e0b" },
  { img: "/clients/logo_meridian.png",   name: "Meridian Consulting", industry: "Consulting",        accent: "#8b5cf6" },
  { img: "/clients/logo_urbanplate.png", name: "UrbanPlate",          industry: "Food & Beverage",   accent: "#ef4444" },
  { img: "/clients/logo_greennest.png",  name: "GreenNest Realty",    industry: "Real Estate",       accent: "#14b8a6" },
  { img: "/clients/logo_skyforge.png",   name: "SkyForge Digital",    industry: "Digital Marketing", accent: "#a855f7" },
];

const industryTags = [
  "Healthcare", "IT Services", "Digital Marketing", "Ecommerce",
  "Real Estate", "Fitness & Wellness", "Consulting", "Food & Beverage",
  "Media & Events", "Education", "Logistics", "Finance",
];

// ─── COUNT-UP HOOK ────────────────────────────────────────────────────────────
function useCountUp(target: number, duration: number, enabled: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [enabled, target, duration]);
  return count;
}

// ─── LOGO CARD ────────────────────────────────────────────────────────────────
function LogoCard({
  client, delay, initial
}: {
  client: typeof clients[0];
  delay: number;
  initial: { x?: number; y?: number; opacity: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ ...initial, scale: 0.92 }}
      animate={isInView ? { x: 0, y: 0, opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      className="group relative bg-white rounded-2xl border border-slate-200/80 overflow-hidden cursor-default flex flex-col items-center justify-between p-6 h-[160px] hover:shadow-xl transition-shadow duration-400"
      style={{
        boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
      }}
    >
      {/* Shimmer sweep on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-600 pointer-events-none"
        style={{
          background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.6) 50%, transparent 70%)",
          transform: "translateX(-100%)",
          animation: "shimmer 0.7s ease forwards",
        }}
      />

      {/* Accent glow on hover */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ boxShadow: `inset 0 0 0 1.5px ${client.accent}40, 0 8px 30px ${client.accent}18` }}
      />

      {/* Bottom left accent dot */}
      <div
        className="absolute bottom-3 left-3 w-2 h-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 scale-0 group-hover:scale-100"
        style={{ background: client.accent }}
      />

      {/* Logo */}
      <div className="relative w-full h-[80px] flex items-center justify-center">
        <Image
          src={client.img}
          alt={client.name}
          fill
          className="object-contain grayscale opacity-55 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 scale-90 group-hover:scale-100"
          sizes="220px"
        />
      </div>

      {/* Bottom info */}
      <div className="flex flex-col items-center gap-1 w-full">
        <span className="text-[11px] font-bold text-slate-700 text-center leading-tight truncate w-full text-center">
          {client.name}
        </span>
        <span
          className="text-[8.5px] font-bold tracking-widest uppercase px-2 py-0.5 rounded-full"
          style={{ color: client.accent, background: `${client.accent}14` }}
        >
          {client.industry}
        </span>
      </div>
    </motion.div>
  );
}

// ─── TICKER STRIP ─────────────────────────────────────────────────────────────
function IndustryTicker() {
  const doubled = [...industryTags, ...industryTags];
  return (
    <div className="relative w-full overflow-hidden border-y border-slate-200/60 py-3 my-16">
      <motion.div
        className="flex gap-8 w-max text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((tag, i) => (
          <span key={i} className="flex items-center gap-4 shrink-0">
            {tag}
            <span className="w-1 h-1 rounded-full bg-blue-400 inline-block" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────
export default function PortfolioSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { once: true, margin: "-80px" });
  const count = useCountUp(100, 1600, isInView);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  const row1 = clients.slice(0, 4);
  const row2 = clients.slice(4, 8);

  return (
    <section
      ref={sectionRef}
      id="clients"
      className="relative w-full bg-[#faf9f6] border-t border-slate-200/80 font-sans overflow-hidden select-none"
    >
      {/* Shimmer keyframes */}
      <style>{`
        @keyframes shimmer {
          0%   { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>

      {/* Background glow blobs */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.05) 0%, transparent 70%)" }} />

      {/* Dot matrix */}
      <div className="absolute inset-0 bg-dot-matrix opacity-50 pointer-events-none" />

      {/* Ghost watermark */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <span className="font-black text-slate-100/80 uppercase leading-none tracking-tighter select-none"
          style={{ fontSize: "clamp(7rem,22vw,18rem)" }}>
          TRUSTED
        </span>
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-28 pb-28">

        {/* ── HEADER ── */}
        <div ref={headingRef} className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-0">

          {/* Left: animated counter headline */}
          <div className="flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 text-[9.5px] font-bold tracking-[0.25em] text-slate-400 uppercase"
            >
              <span className="w-6 h-[1.5px] bg-blue-600" />
              Our Clients
            </motion.div>

            <div className="overflow-hidden">
              <motion.div
                initial={{ y: "105%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number,number,number,number], delay: 0.05 }}
                className="flex items-end gap-2 leading-none"
              >
                <span className="text-[clamp(4rem,12vw,8rem)] font-black text-slate-900 tracking-tighter tabular-nums leading-none">
                  {count}
                </span>
                <span className="text-[clamp(2rem,5vw,4rem)] font-black text-blue-600 mb-1">+</span>
              </motion.div>
            </div>

            <div className="overflow-hidden">
              <motion.h2
                initial={{ y: "105%" }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number,number,number,number], delay: 0.12 }}
                className="text-[clamp(1.4rem,3vw,2.2rem)] font-bold text-slate-900 tracking-tight leading-[1.2]"
              >
                Businesses trust us<br />
                <span className="text-slate-400 font-normal">to deliver results globally.</span>
              </motion.h2>
            </div>
          </div>

          {/* Right: description + stat pills */}
          <div className="flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[14.5px] text-slate-500 leading-relaxed"
            >
              From healthcare to hospitality, fitness to finance — our clients span every industry, and every one of them gets the same level of dedication, craftsmanship, and care.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              {[
                { label: "18+ Countries", color: "bg-blue-50 text-blue-700 border-blue-200" },
                { label: "120+ Projects", color: "bg-purple-50 text-purple-700 border-purple-200" },
                { label: "14+ Years",     color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
              ].map((pill) => (
                <span
                  key={pill.label}
                  className={`text-[10px] font-bold tracking-widest uppercase px-4 py-1.5 rounded-full border ${pill.color}`}
                >
                  {pill.label}
                </span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* ── INDUSTRY TICKER ── */}
        <IndustryTicker />

        {/* ── CARD GRID ROW 1: cascade top → left to right ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
          {row1.map((client, i) => (
            <LogoCard
              key={client.name}
              client={client}
              delay={i * 0.1}
              initial={{ y: -50, opacity: 0 }}
            />
          ))}
        </div>

        {/* ── DIVIDER WITH LABEL ── */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0.5 }}
          className="relative flex items-center gap-4 my-6"
        >
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
          <span className="text-[9px] font-bold tracking-[0.25em] text-slate-300 uppercase shrink-0">
            And many more
          </span>
          <div className="flex-1 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent" />
        </motion.div>

        {/* ── CARD GRID ROW 2: cascade bottom → right to left ── */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {row2.map((client, i) => (
            <LogoCard
              key={client.name}
              client={client}
              delay={(3 - i) * 0.1}          // reverse stagger: rightmost first
              initial={{ y: 50, opacity: 0 }}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
