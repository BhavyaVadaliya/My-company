"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { 
  Lightbulb,
  ShoppingCart,
  Code2,
  Palette,
  Gauge,
  Megaphone,
  ArrowUpRight,
  ChevronRight
} from "lucide-react";

interface ServiceItem {
  id: string;
  num: string;
  title: string;
  description: string;
  pills: string[];
  icon: any;
}

const servicesList: ServiceItem[] = [
  {
    id: "it-consultation",
    num: "01",
    title: "IT Consultation",
    description: "Our expert strategic recommendations and guidance to optimize your technology infrastructure and drive business success.",
    pills: ["Strategy", "Consultation", "Management"],
    icon: Lightbulb
  },
  {
    id: "ecommerce",
    num: "02",
    title: "Ecommerce Solutions",
    description: "We leverage our expertise with WooCommerce and Shopify to create robust and user-friendly online stores with seamless selling experiences.",
    pills: ["WooCommerce", "Shopify", "Payment Gateways"],
    icon: ShoppingCart
  },
  {
    id: "web-development",
    num: "03",
    title: "Website Development",
    description: "Our website development service delivers tailor-made websites that captivate users, enhance online presence, and drive business growth.",
    pills: ["WordPress", "Plugins", "Customization", "Security"],
    icon: Code2
  },
  {
    id: "ui-ux",
    num: "04",
    title: "UI/UX Design",
    description: "Deliver exceptional user experiences with our UI/UX design service, combining aesthetics and user-centric digital interfaces.",
    pills: ["Website", "Mobile App", "Email Marketing"],
    icon: Palette
  },
  {
    id: "web-optimization",
    num: "05",
    title: "Website Optimization",
    description: "Maximize your website's potential with our Website Optimization service, improving speed, usability, and boosting online presence.",
    pills: ["Site Audit", "Page Speed", "Broken Links", "Schema"],
    icon: Gauge
  },
  {
    id: "digital-marketing",
    num: "06",
    title: "Digital Marketing",
    description: "Our Digital Marketing solutions optimize online presence, engage customers, and achieve marketing objectives effectively.",
    pills: ["SMM", "SEO", "Google Analytics"],
    icon: Megaphone
  }
];

// ==========================================
// 1. ACTIVE SHOWCASE MICRO-VISUALIZERS
// ==========================================

// IT Consultation Visualizer
function ITConsultationVisualizer() {
  const [phase, setPhase] = useState(0);
  const phases = [
    { title: "Infrastructure Audit", stat: "Score: 94 / 100", color: "text-blue-600" },
    { title: "Tech Stack Review", stat: "Savings: 38% identified", color: "text-emerald-600" },
    { title: "Governance Roadmap", stat: "SLA uptime: 99.99%", color: "text-indigo-600" },
  ];
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>STRATEGY ROADMAP</span>
        <span className="text-[8px] font-bold bg-blue-100 text-blue-800 px-1.5 py-0.5 rounded uppercase">Phase 0{phase + 1}</span>
      </div>
      <div>
        <div className={`text-[12px] font-bold transition-colors duration-300 ${phases[phase].color}`}>{phases[phase].title}</div>
        <div className="text-[10px] font-mono text-slate-500 mt-0.5">{phases[phase].stat}</div>
      </div>
      <div className="flex justify-between items-center">
        <div className="flex gap-1">
          {[0,1,2].map(i => <div key={i} className={`h-1 rounded-full transition-all duration-300 ${i === phase ? "w-4 bg-blue-600" : "w-1 bg-slate-200"}`} />)}
        </div>
        <button onClick={(e)=>{e.stopPropagation(); setPhase(p=>(p+1)%3);}} className="px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-[9px] font-bold tracking-wider uppercase text-white rounded shadow-sm">Next Phase</button>
      </div>
    </div>
  );
}

// Ecommerce Visualizer
function EcommerceVisualizer() {
  const [cart, setCart] = useState(3);
  const [platform, setPlatform] = useState<"Shopify" | "WooCommerce">("Shopify");
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>STORE DASHBOARD</span>
        <span className="text-emerald-600 font-bold text-[9px] flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse inline-block" />Live</span>
      </div>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold text-slate-800">{platform}</div>
          <div className="text-[9px] font-mono text-slate-500 mt-0.5">{cart} items in cart · Checkout ready</div>
        </div>
        <button onClick={(e)=>{e.stopPropagation(); setCart(c=>c+1);}} className="px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-[9px] font-bold text-white rounded shadow-sm">Add Item</button>
      </div>
      <div className="flex gap-2">
        {(["Shopify", "WooCommerce"] as const).map(p => (
          <button key={p} onClick={(e)=>{e.stopPropagation(); setPlatform(p);}} className={`px-2 py-0.5 rounded text-[8px] font-bold border transition-all duration-200 ${platform===p ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-200"}`}>{p}</button>
        ))}
      </div>
    </div>
  );
}

// Website Development Visualizer
function WebDevVisualizer() {
  const [building, setBuilding] = useState(false);
  const [progress, setProgress] = useState(0);
  const triggerBuild = () => {
    if (building) return;
    setBuilding(true); setProgress(0);
    const step = setInterval(() => setProgress(p => { if(p>=100){ clearInterval(step); setBuilding(false); return 100; } return p+5; }), 80);
  };
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>WORDPRESS BUILD</span>
        <span className={`font-bold text-[9px] ${building ? "text-amber-600" : progress===100 ? "text-emerald-600" : "text-slate-400"}`}>{building ? "BUILDING" : progress===100 ? "DEPLOYED" : "IDLE"}</span>
      </div>
      <div>
        <div className="flex justify-between text-[9px] font-mono text-slate-500 mb-1.5">
          <span>Build progress</span><span>{progress}%</span>
        </div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 rounded-full transition-all duration-100" style={{width:`${progress}%`}} />
        </div>
      </div>
      <button onClick={(e)=>{e.stopPropagation(); triggerBuild();}} disabled={building} className="self-end px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-[9px] font-bold uppercase text-white rounded shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">{building ? "Building…" : "Deploy Site"}</button>
    </div>
  );
}

// UI/UX Visualizer
function UIUXVisualizer() {
  const [view, setView] = useState<"desktop"|"mobile">("desktop");
  const [accent, setAccent] = useState("#3b82f6");
  const colors = ["#3b82f6","#8b5cf6","#f59e0b","#10b981"];
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>DESIGN PREVIEW</span>
        <div className="flex gap-1">
          {(["desktop","mobile"] as const).map(v => <button key={v} onClick={(e)=>{e.stopPropagation();setView(v);}} className={`px-2 py-0.5 rounded text-[8px] font-bold border transition-all ${view===v?"bg-slate-900 text-white border-slate-900":"bg-white text-slate-400 border-slate-200"}`}>{v}</button>)}
        </div>
      </div>
      <div className="flex items-center gap-3">
        <div className={`border border-slate-200 rounded bg-white flex flex-col gap-1 p-1.5 transition-all duration-300 ${view==="mobile"?"w-8 h-12":"w-20 h-10"}`}>
          <div className="h-1.5 rounded-full w-full" style={{background:accent}} />
          <div className="h-1 rounded-full w-3/4 bg-slate-200" />
          <div className="h-1 rounded-full w-1/2 bg-slate-200" />
        </div>
        <div className="flex gap-1.5">
          {colors.map(c=><button key={c} onClick={(e)=>{e.stopPropagation();setAccent(c);}} className={`w-4 h-4 rounded-full border-2 transition-all ${accent===c?"border-slate-700 scale-125":"border-transparent"}`} style={{background:c}} />)}
        </div>
      </div>
      <div className="text-[8px] font-mono text-slate-400">{view=="desktop"?"1440px desktop frame":"375px mobile frame"} · accent applied</div>
    </div>
  );
}

// Website Optimization Visualizer
function OptimizationVisualizer() {
  const [score, setScore] = useState(64);
  const [scanning, setScanning] = useState(false);
  const runAudit = () => {
    if (scanning) return;
    setScanning(true);
    setTimeout(() => { setScore(Math.floor(Math.random()*18)+82); setScanning(false); }, 1800);
  };
  const color = score >= 90 ? "text-emerald-600" : score >= 75 ? "text-amber-500" : "text-red-500";
  const bar = score >= 90 ? "bg-emerald-500" : score >= 75 ? "bg-amber-400" : "bg-red-500";
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>PAGE SPEED AUDIT</span>
        <span className={`font-bold ${color}`}>{scanning ? "SCANNING…" : score >= 90 ? "EXCELLENT" : score >= 75 ? "GOOD" : "POOR"}</span>
      </div>
      <div>
        <div className="flex justify-between text-[9px] font-mono mb-1.5"><span className="text-slate-500">Lighthouse score</span><span className={`font-bold ${color}`}>{score}/100</span></div>
        <div className="h-2 bg-slate-200 rounded-full overflow-hidden"><div className={`h-full rounded-full transition-all duration-700 ${bar}`} style={{width:`${score}%`}} /></div>
      </div>
      <button onClick={(e)=>{e.stopPropagation();runAudit();}} disabled={scanning} className="self-end px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-[9px] font-bold uppercase text-white rounded shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">{scanning?"Scanning…":"Run Audit"}</button>
    </div>
  );
}

// Digital Marketing Visualizer
function DigitalMarketingVisualizer() {
  const [channel, setChannel] = useState<"SEO"|"SMM"|"Analytics">("SEO");
  const stats: Record<string,{value:string,label:string,trend:string}> = {
    SEO: { value: "+142%", label: "Organic traffic growth", trend: "↑" },
    SMM: { value: "4.8×", label: "Avg. engagement rate", trend: "↑" },
    Analytics: { value: "98.2%", label: "Conversion tracking", trend: "●" },
  };
  const s = stats[channel];
  return (
    <div className="bg-slate-50/70 border border-slate-200/60 rounded-xl p-4 h-[120px] w-full flex flex-col justify-between shadow-sm">
      <div className="flex justify-between items-center text-[9px] font-mono text-slate-400">
        <span>MARKETING DASHBOARD</span>
        <span className="text-blue-600 font-bold text-[9px]">LIVE</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-[22px] font-black text-slate-900 leading-none">{s.trend} {s.value}</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[9px] text-slate-500 font-mono">{s.label}</span>
        <div className="flex gap-1">
          {(["SEO","SMM","Analytics"] as const).map(c=><button key={c} onClick={(e)=>{e.stopPropagation();setChannel(c);}} className={`px-1.5 py-0.5 rounded text-[7.5px] font-bold border transition-all ${channel===c?"bg-slate-900 text-white border-slate-900":"bg-white text-slate-400 border-slate-200"}`}>{c}</button>)}
        </div>
      </div>
    </div>
  );
}

const visualizers: Record<string, React.ComponentType> = {
  "it-consultation": ITConsultationVisualizer,
  "ecommerce": EcommerceVisualizer,
  "web-development": WebDevVisualizer,
  "ui-ux": UIUXVisualizer,
  "web-optimization": OptimizationVisualizer,
  "digital-marketing": DigitalMarketingVisualizer,
};

// ==========================================
// 2. PARALLAX SCROLL-LINKED REVEAL WRAPPER
// ==========================================
function ParallaxCardWrapper({ 
  children, 
  id, 
  isActive 
}: { 
  children: React.ReactNode; 
  id: string; 
  isActive: boolean; 
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track progress of the card through the screen viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Smooth scroll transformations mapping values
  // Comes from the right on entrance (x: 90 -> 0), goes upward on exit (y: 0 -> -90)
  const x = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [90, 0, 0, 0]);
  const y = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0, 0, 0, -90]);
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.95, 1, 1, 0.95]);

  return (
    <motion.div
      ref={containerRef}
      id={id}
      style={{ x, y, opacity, scale }}
      className={`bg-white border rounded-2xl p-8 sm:p-10 shadow-2xl transition-all duration-500 relative overflow-hidden min-h-[440px] flex flex-col justify-between ${
        isActive 
          ? "border-blue-250 shadow-blue-500/5 ring-1 ring-blue-500/10" 
          : "border-slate-200/90 shadow-slate-200/40"
      }`}
    >
      {children}
    </motion.div>
  );
}

// ==========================================
// 3. MAIN SERVICES SHOWCASE (STICKY SCROLL)
// ==========================================
export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  // Precise scroll-center tracking to align highlights mathematically
  useEffect(() => {
    const handleScroll = () => {
      const cards = servicesList.map((s) => document.getElementById(s.id));
      const viewportCenter = window.innerHeight / 2;
      
      let closestIndex = 0;
      let minDistance = Infinity;

      cards.forEach((card, index) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveIndex(closestIndex);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on load to establish active highlighting
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Smooth scroll trigger targeting anchor elements
  const handleNavClick = (id: string, index: number) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      setActiveIndex(index);
    }
  };

  return (
    <section id="solutions" className="relative w-full py-28 bg-[#faf9f6] text-[#0f172a] border-t border-slate-200/80 font-sans select-none">
      
      {/* Subtle Environmental Watermarks */}
      <div className="absolute inset-0 bg-dot-matrix opacity-60 pointer-events-none" />
      <div className="absolute inset-0 bg-enterprise-grid opacity-30 pointer-events-none" />
      
      <div className="w-full max-w-7xl mx-auto px-6 relative z-10 space-y-16">
        
        {/* 1. FULL-WIDTH SECTION HEADER (SLIDED UP TO TOP OF THE WHOLE SECTION) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200/80 pb-12">
          <div className="space-y-4 max-w-2xl text-left overflow-hidden">
            <div className="overflow-hidden">
              <motion.span 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-[10px] text-slate-600 font-sans tracking-widest uppercase font-bold"
              >
                ⚡ PLATFORM CAPABILITIES
              </motion.span>
            </div>
            
            <div className="overflow-hidden">
              <motion.h2 
                initial={{ y: "100%" }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.1 }}
                className="text-3xl sm:text-4xl lg:text-[40px] font-sans font-bold tracking-tight text-slate-900 leading-[1.12]"
              >
                Standardized capabilities configured specifically for digital operations.
              </motion.h2>
            </div>
          </div>
          
          <div className="overflow-hidden">
            <motion.p 
              initial={{ y: "100%", opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number], delay: 0.2 }}
              className="max-w-xs text-[12px] sm:text-[13px] text-slate-400 text-left leading-relaxed font-normal"
            >
              Aetheric Systems delivers secure cloud infrastructure matrices certified for high-compliance global execution.
            </motion.p>
          </div>
        </div>

        {/* 2. DYNAMIC SPLIT-SCREEN LAYOUT (STARTING PERFECTLY SYMMETRIC) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start text-left relative">
          
          {/* Left Column: Sticky Sidebar ONLY holding typographic navigation triggers (Span 5) */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 flex flex-col w-full border-t border-slate-200 self-start">
            {servicesList.map((service, index) => (
              <button
                key={service.id}
                onClick={() => handleNavClick(service.id, index)}
                className={`w-full py-4.5 border-b border-slate-200/80 flex items-center justify-between group transition-all duration-300 text-left ${
                  activeIndex === index ? "bg-[#faf9f6]" : "hover:bg-slate-50/20"
                }`}
              >
                <div className="flex items-center gap-6">
                  <span className={`font-mono text-[10.5px] font-bold tracking-wider transition-all duration-300 ${
                    activeIndex === index ? "text-blue-600 scale-105" : "text-slate-400"
                  }`}>
                    0{index + 1}
                  </span>
                  <span className={`font-sans text-[15px] sm:text-[16px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    activeIndex === index 
                      ? "text-blue-600 translate-x-2.5" 
                      : "text-slate-500 group-hover:text-slate-900 group-hover:translate-x-1"
                  }`}>
                    {service.title}
                  </span>
                </div>
                
                <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                  activeIndex === index 
                    ? "text-blue-600 translate-x-1 opacity-100" 
                    : "text-slate-350 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5"
                }`} />
              </button>
            ))}
          </div>

          {/* Right Column: Scrollable Stack of Active Capability Cards (Span 7) */}
          {/* Perfectly aligned horizontally with the top of the Left Navigation triggers list */}
          <div className="lg:col-span-7 flex flex-col space-y-24 w-full">
            {servicesList.map((service, index) => {
              const ActiveIcon = service.icon;
              const ActiveVisualizer = visualizers[service.id];
              return (
                <ParallaxCardWrapper 
                  key={service.id}
                  id={service.id}
                  isActive={activeIndex === index}
                >
                  {/* Accent Spotlight Background Grid */}
                  <div className="absolute inset-0 bg-dot-matrix opacity-10 pointer-events-none" />
                  
                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center">
                      <span className={`text-[10px] font-mono font-bold tracking-widest px-3 py-1 rounded uppercase border transition-all duration-300 ${
                        activeIndex === index 
                          ? "text-blue-600 bg-blue-50 border-blue-200/50" 
                          : "text-slate-400 bg-slate-50 border-slate-200"
                      }`}>
                        0{index + 1} • Platform Service
                      </span>
                      <div className={`p-2.5 rounded-xl border transition-all duration-300 ${
                        activeIndex === index 
                          ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm" 
                          : "bg-slate-50 border-slate-150 text-slate-400"
                      }`}>
                        <ActiveIcon className="w-5 h-5" />
                      </div>
                    </div>
                    
                    <div className="space-y-2 text-left">
                      <h3 className="text-xl sm:text-2xl font-sans font-bold text-slate-900 tracking-tight">
                        {service.title}
                      </h3>
                      <p className="text-[13px] sm:text-[14px] text-slate-500 leading-relaxed font-normal">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Integrated Micro-Visualizer Sandbox */}
                  <div className="my-6 relative z-10 w-full">
                    {ActiveVisualizer && <ActiveVisualizer />}
                  </div>

                  {/* Bottom Footer pills */}
                  <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10 mt-auto">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {service.pills.map((pill) => (
                        <span 
                          key={pill}
                          className="text-[9px] font-bold font-sans tracking-wide text-slate-500 bg-slate-100/80 border border-slate-200 px-3 py-1 rounded uppercase"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>

                    <a 
                      href="#contact" 
                      className="inline-flex items-center gap-1 text-[11px] font-bold tracking-wider text-blue-600 uppercase hover:text-blue-700 transition-colors duration-200 group/link text-left"
                    >
                      Enterprise Integration
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform duration-200" />
                    </a>
                  </div>
                </ParallaxCardWrapper>
              )
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
