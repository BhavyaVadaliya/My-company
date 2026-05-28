"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// ==========================================
// 1. ANIMATED COUNTER HOOK
// ==========================================
function useCountUp(target: number, duration: number = 2000, enabled: boolean = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [enabled, target, duration]);

  return count;
}

// ==========================================
// 2. INDIVIDUAL STAT ITEM
// ==========================================
function StatItem({ value, suffix, label, delay }: { value: number; suffix: string; label: string; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const count = useCountUp(value, 1800, isInView);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay }}
      className="flex flex-col gap-2 text-left"
    >
      <div className="flex items-end gap-0.5 leading-none">
        <span className="text-[48px] sm:text-[56px] font-bold font-sans tracking-tight text-slate-900 tabular-nums">
          {count}
        </span>
        <span className="text-[28px] sm:text-[34px] font-bold text-blue-600 mb-1">
          {suffix}
        </span>
      </div>
      <p className="text-[10.5px] font-bold font-sans tracking-[0.2em] text-slate-400 uppercase">
        {label}
      </p>
    </motion.div>
  );
}

// ==========================================
// 3. MAIN ABOUT SECTION
// ==========================================
export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef(null);
  const statsRef = useRef(null);
  const isQuoteInView = useInView(quoteRef, { once: true, margin: "-100px" });
  const isStatsInView = useInView(statsRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Subtle parallax depth on the decorative background element
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  const stats = [
    { value: 14, suffix: "+", label: "Years of Experience", delay: 0 },
    { value: 120, suffix: "+", label: "Projects Completed", delay: 0.1 },
    { value: 18, suffix: "+", label: "Countries Served", delay: 0.2 },
    { value: 240, suffix: "+", label: "Satisfied Clients", delay: 0.3 },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full bg-[#faf9f6] text-[#0f172a] border-t border-slate-200/80 font-sans overflow-hidden select-none"
    >
      {/* Subtle grid backdrop */}
      <div className="absolute inset-0 bg-dot-matrix opacity-50 pointer-events-none" />
      <div className="absolute inset-0 bg-enterprise-grid opacity-25 pointer-events-none" />

      {/* Decorative large background wordmark */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
      >
        <span className="text-[clamp(5rem,18vw,14rem)] font-black tracking-tighter text-slate-100/60 uppercase leading-none">
          AETHERIC
        </span>
      </motion.div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">

        {/* ── TOP SPLIT ROW ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 pt-28 pb-20 items-center border-b border-slate-200/70">

          {/* LEFT — Editorial Quote Block */}
          <div ref={quoteRef} className="flex flex-col gap-8">

            {/* Section label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={isQuoteInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 text-[9.5px] font-bold tracking-[0.25em] text-slate-400 uppercase"
            >
              <span className="w-6 h-[1.5px] bg-blue-600 inline-block" />
              Who We Are
            </motion.div>

            {/* Quote */}
            <div className="overflow-hidden">
              <motion.blockquote
                initial={{ y: "100%", opacity: 0 }}
                animate={isQuoteInView ? { y: 0, opacity: 1 } : {}}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
                className="text-[clamp(1.6rem,3.5vw,2.6rem)] font-bold leading-[1.15] tracking-tight text-slate-900"
              >
                &ldquo;Technology is best when it{" "}
                <span className="text-blue-600">brings people</span>{" "}
                together.&rdquo;
              </motion.blockquote>
            </div>

            {/* Attribution */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={isQuoteInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex items-center gap-3"
            >
              <div className="w-8 h-[1.5px] bg-slate-300" />
              <span className="text-[10px] font-bold tracking-[0.25em] text-slate-400 uppercase">
                Patricia Cross
              </span>
            </motion.div>

            {/* Decorative vertical rule accent */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={isQuoteInView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
              style={{ originY: 0 }}
              className="absolute left-0 top-28 bottom-20 w-[2px] bg-gradient-to-b from-blue-600/60 via-blue-400/20 to-transparent hidden lg:block"
            />

          </div>

          {/* RIGHT — Company Description */}
          <div className="flex flex-col gap-7">

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="text-[14.5px] sm:text-[15.5px] text-slate-600 leading-relaxed"
            >
              Welcome to <strong className="text-slate-900 font-bold">Aetheric Systems</strong>. We are a team of experienced engineers and strategists who specialise in delivering high-quality cloud infrastructure, security, and digital transformation services to businesses of all scales.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="text-[13.5px] sm:text-[14.5px] text-slate-500 leading-relaxed"
            >
              Our capabilities span Cloud Architecture, DevOps Automation, Zero-Trust Security, Compliance Governance, and Edge Delivery. We have been in the industry for over a decade and have built a reputation for delivering outstanding results — certified, scalable, and audited for global operations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-7 py-3.5 border border-slate-900 bg-transparent hover:bg-slate-900 text-slate-900 hover:text-white text-[11px] font-bold tracking-widest uppercase transition-all duration-300 rounded"
              >
                More About Us
                <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>

          </div>

        </div>

        {/* ── BOTTOM STATS ROW ── */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-0 py-16"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col ${
                i < stats.length - 1
                  ? "lg:border-r lg:border-slate-200/80 lg:pr-12"
                  : ""
              } ${i > 0 ? "lg:pl-12" : ""}`}
            >
              <StatItem
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                delay={stat.delay}
              />
            </div>
          ))}
        </div>

      </div>

      {/* Bottom fade for seamless continuation */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#faf9f6] to-transparent pointer-events-none" />
    </section>
  );
}
