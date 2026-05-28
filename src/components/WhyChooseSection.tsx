"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// ─── DATA ─────────────────────────────────────────────────────────────────────
const reasons = [
  {
    num: "01",
    title: "Expertise &\nExperience",
    detail: "14+ years delivering world-class digital solutions across 18 countries with proven, enterprise-grade methodologies.",
    colSpan: "lg:col-span-2",
    wide: true,
  },
  {
    num: "02",
    title: "Customized\nApproach",
    detail: "Every solution tailor-built to your unique business goals, brand voice, and user needs.",
    colSpan: "lg:col-span-1",
    wide: false,
  },
  {
    num: "03",
    title: "Proven Track\nRecord",
    detail: "120+ successful projects with measurable, client-verified outcomes and documented case studies.",
    colSpan: "lg:col-span-1",
    wide: false,
  },
  {
    num: "04",
    title: "Comprehensive\nServices",
    detail: "From ideation to deployment — design, development, SEO and marketing under one roof. One team, full ownership.",
    colSpan: "lg:col-span-2",
    wide: true,
  },
];

// Full-width horizontal card for the last item
const lastReason = {
  num: "05",
  title: "Instant Dedicated Support",
  detail: "Round-the-clock priority support with guaranteed SLA response times, a named account manager, and proactive incident alerts.",
};

// ─── BENTO CARD ───────────────────────────────────────────────────────────────
function BentoCard({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1],
        delay: (index % 3) * 0.11,
      }}
      className={`group relative ${reason.colSpan} flex flex-col justify-between min-h-[240px] rounded-2xl p-8 overflow-hidden cursor-default border border-white/[0.07] hover:border-blue-500/25 transition-all duration-500`}
      style={{
        background:
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.02) 100%)",
      }}
    >
      {/* Hover top-sweep accent line */}
      <div className="absolute top-0 left-8 right-8 h-[1.5px] overflow-hidden rounded-full">
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-500"
        />
      </div>

      {/* Blue hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(59,130,246,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Ghost oversized number */}
      <span
        className="absolute -bottom-6 -right-3 font-black text-white/[0.04] leading-none select-none pointer-events-none"
        style={{ fontSize: "clamp(80px, 12vw, 120px)", fontFamily: "sans-serif" }}
      >
        {reason.num}
      </span>

      {/* Top row: num + arrow */}
      <div className="relative z-10 flex items-start justify-between mb-auto">
        <span className="text-[10px] font-mono font-bold tracking-[0.22em] text-blue-400/70 uppercase">
          {reason.num}
        </span>
        <ArrowUpRight className="w-4 h-4 text-white/15 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300" />
      </div>

      {/* Content — pinned to bottom */}
      <div className="relative z-10 mt-10 space-y-3">
        <h3
          className="text-[1.35rem] sm:text-2xl font-bold text-white leading-[1.2] tracking-tight"
          style={{ whiteSpace: "pre-line" }}
        >
          {reason.title}
        </h3>
        <p className="text-[13px] text-slate-400 leading-relaxed">
          {reason.detail}
        </p>
      </div>
    </motion.div>
  );
}

// ─── HORIZONTAL LAST CARD ─────────────────────────────────────────────────────
function LastCard() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 44 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
      className="group relative lg:col-span-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-8 rounded-2xl p-8 overflow-hidden cursor-default border border-white/[0.07] hover:border-blue-500/25 transition-all duration-500"
      style={{
        background:
          "linear-gradient(135deg, rgba(59,130,246,0.07) 0%, rgba(255,255,255,0.03) 100%)",
      }}
    >
      {/* Top-sweep */}
      <div className="absolute top-0 left-8 right-8 h-[1.5px] overflow-hidden rounded-full">
        <motion.div
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ originX: 0 }}
          className="h-full bg-gradient-to-r from-blue-500 via-indigo-400 to-blue-500"
        />
      </div>

      {/* Glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-500"
        style={{
          background:
            "radial-gradient(circle at 20% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }}
      />

      {/* Ghost num */}
      <span
        className="absolute -bottom-6 right-4 font-black text-white/[0.04] leading-none select-none pointer-events-none"
        style={{ fontSize: "clamp(80px, 12vw, 120px)" }}
      >
        {lastReason.num}
      </span>

      <div className="relative z-10 flex items-center gap-5">
        <span className="text-[10px] font-mono font-bold tracking-[0.22em] text-blue-400/70 shrink-0">
          {lastReason.num}
        </span>
        <div className="w-px h-8 bg-white/10 shrink-0" />
        <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight tracking-tight">
          {lastReason.title}
        </h3>
      </div>

      <p className="relative z-10 text-[13px] text-slate-400 leading-relaxed max-w-sm sm:text-right">
        {lastReason.detail}
      </p>
    </motion.div>
  );
}

// ─── MAIN SECTION ─────────────────────────────────────────────────────────────
export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={sectionRef}
      id="why-choose"
      className="relative w-full font-sans overflow-hidden select-none"
      style={{ background: "#070c18" }}
    >
      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(99,102,241,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(99,102,241,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* Top radial glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[380px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 0%, rgba(59,130,246,0.13) 0%, transparent 70%)",
        }}
      />

      {/* Parallax ghost wordmark */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden"
      >
        <span
          className="font-black text-white/[0.022] uppercase leading-none tracking-tighter"
          style={{ fontSize: "clamp(7rem, 22vw, 20rem)" }}
        >
          CHOOSE
        </span>
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-28">

        {/* ── SECTION HEADER ── */}
        <div
          ref={headingRef}
          className="flex flex-col items-center text-center gap-5 mb-16"
        >
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-3 text-[9.5px] font-bold tracking-[0.28em] text-blue-400 uppercase"
          >
            <span className="w-6 h-[1px] bg-blue-500/60 inline-block" />
            Why Choose Us
            <span className="w-6 h-[1px] bg-blue-500/60 inline-block" />
          </motion.div>

          {/* Heading mask reveal */}
          <div className="overflow-hidden">
            <motion.h2
              initial={{ y: "110%" }}
              animate={isInView ? { y: 0 } : {}}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
                delay: 0.07,
              }}
              className="text-[clamp(2.1rem,5vw,3.8rem)] font-bold text-white tracking-tight leading-[1.1]"
            >
              Boost Your Business With{" "}
              <span
                className="text-transparent bg-clip-text"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #60a5fa 0%, #818cf8 100%)",
                }}
              >
                Aetheric Systems
              </span>
            </motion.h2>
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="text-[14px] text-slate-400 leading-relaxed max-w-xl"
          >
            Our team assists you in transforming your business through the latest
            tech capabilities — staying ahead of the curve, every step of the way.
          </motion.p>
        </div>

        {/* ── BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {reasons.map((r, i) => (
            <BentoCard key={r.num} reason={r} index={i} />
          ))}
          <LastCard />
        </div>

        {/* ── CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          className="flex justify-center mt-16"
        >
          <a
            href="#contact"
            className="group relative inline-flex items-center gap-3 px-10 py-4 rounded-full text-[11px] font-bold tracking-widest uppercase text-white overflow-hidden transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #2563eb 0%, #4f46e5 100%)",
              boxShadow: "0 16px 48px rgba(59,130,246,0.28)",
            }}
          >
            {/* Shine sweep on hover */}
            <span
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.12) 50%, transparent 65%)",
              }}
            />
            How We Work
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Bottom fade into next section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, #070c18)",
        }}
      />
    </section>
  );
}
