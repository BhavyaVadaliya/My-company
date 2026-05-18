'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Users, Zap, Heart, Clock, TrendingUp } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: 'Expert Team of 50+ Professionals',
    description: 'A diverse group of seasoned developers, designers, and strategists with years of industry experience.',
  },
  {
    icon: Zap,
    title: 'Agile Development Process',
    description: 'Quick iterations, continuous delivery, and complete adaptability to changing business requirements.',
  },
  {
    icon: Heart,
    title: '100% Customer Satisfaction',
    description: 'A proven track record of delivering successful projects that exceed our clients\' expectations.',
  },
  {
    icon: Clock,
    title: '24/7 Support & Maintenance',
    description: 'Round-the-clock monitoring and dedicated support to ensure your platforms run flawlessly.',
  },
  {
    icon: TrendingUp,
    title: 'Competitive Pricing',
    description: 'Maximum value for your investment with transparent pricing and no hidden costs.',
  },
]

// Custom animated counter component
const Counter = ({ from = 0, to, duration = 2, suffix = '' }: { from?: number, to: number, duration?: number, suffix?: string }) => {
  const count = useMotionValue(from)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const [display, setDisplay] = useState(from)

  useEffect(() => {
    const unsubscribe = rounded.on('change', (latest) => {
      setDisplay(latest)
    })
    return () => unsubscribe()
  }, [rounded])

  return (
    <motion.span
      whileInView={{ opacity: 1 }}
      onViewportEnter={() => {
        animate(count, to, { duration, ease: "easeOut" })
      }}
      viewport={{ once: true }}
    >
      {display}{suffix}
    </motion.span>
  )
}

// Circular progress component
const CircularProgress = ({ percentage, label }: { percentage: number, label: string }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative w-20 h-20 mb-3">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="rgba(255,255,255,0.1)"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <motion.circle
            cx="50"
            cy="50"
            r="40"
            fill="transparent"
            stroke="url(#gradient)"
            strokeWidth="8"
            strokeDasharray="251.2" // 2 * PI * 40
            initial={{ strokeDashoffset: 251.2 }}
            whileInView={{ strokeDashoffset: 251.2 - (251.2 * percentage) / 100 }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: true }}
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#00D9FF" />
              <stop offset="100%" stopColor="#8B00FF" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex items-center justify-center font-bold text-white">
          <Counter to={percentage} suffix="%" duration={1.5} />
        </div>
      </div>
      <span className="text-sm font-medium text-gray-300">{label}</span>
    </div>
  )
}

export const WhyChooseUs = () => {
  return (
    <section id="why-us" className="relative py-32 bg-dark-950 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-dark-900 to-transparent z-0" />
      <div className="absolute -left-[20%] top-[20%] w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Why Partner With Us"
          subtitle="We combine innovation, expertise, and dedication to deliver exceptional results"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16 items-center">
          
          {/* Left Side: Features List */}
          <div className="space-y-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="flex gap-6 group"
                >
                  <div className="flex-shrink-0 relative">
                    <div className="w-14 h-14 rounded-xl bg-dark-800 border border-white/10 flex items-center justify-center group-hover:border-accent-cyan transition-colors duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_20px_rgba(0,217,255,0.3)]">
                      <motion.div
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", delay: 0.3 + index * 0.15 }}
                      >
                        <Icon className="w-6 h-6 text-accent-cyan" />
                      </motion.div>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-accent-cyan transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Right Side: Animated Infographic */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-dark-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-card hover:shadow-card-hover transition-shadow duration-500 relative overflow-hidden">
              {/* Infographic Background Glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-[80px]" />

              <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/5 pb-4">Performance Metrics</h3>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-4 mb-12">
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-cyan/30 transition-colors">
                  <div className="text-3xl font-bold text-accent-cyan mb-1">
                    <Counter to={500} suffix="+" duration={2} />
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Projects</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-cyan/30 transition-colors">
                  <div className="text-3xl font-bold text-primary-500 mb-1">
                    <Counter to={200} suffix="+" duration={2} />
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Clients</div>
                </div>
                <div className="text-center p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-accent-cyan/30 transition-colors">
                  <div className="text-3xl font-bold text-purple-400 mb-1">
                    <Counter to={99} suffix=".9%" duration={2} />
                  </div>
                  <div className="text-xs text-gray-400 uppercase tracking-wider">Uptime</div>
                </div>
              </div>

              {/* Animated Bar Chart */}
              <div className="mb-12">
                <h4 className="text-sm font-semibold text-gray-300 mb-6 uppercase tracking-wider">Growth Trajectory</h4>
                <div className="flex items-end justify-between h-40 gap-2">
                  {[40, 55, 35, 70, 60, 90, 100].map((height, i) => (
                    <div key={i} className="w-full relative group">
                      {/* Bar */}
                      <motion.div
                        className="w-full bg-gradient-to-t from-primary-500/20 to-accent-cyan rounded-t-sm"
                        initial={{ height: 0 }}
                        whileInView={{ height: `${height}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1, ease: "easeOut" }}
                      />
                      {/* Hover Tooltip */}
                      <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-dark-900 text-xs font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {height}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Circular Progress Indicators */}
              <div className="flex justify-around pt-8 border-t border-white/5">
                <CircularProgress percentage={95} label="Web Dev" />
                <CircularProgress percentage={90} label="UI/UX Design" />
                <CircularProgress percentage={85} label="Marketing" />
              </div>

            </div>

            {/* Floating Decorative Elements */}
            <motion.div
              className="absolute -right-8 -top-8 w-20 h-20 bg-gradient-to-br from-accent-cyan to-blue-500 rounded-2xl opacity-50 blur-md mix-blend-screen"
              animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute -left-8 -bottom-8 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full opacity-50 blur-md mix-blend-screen"
              animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            />
          </motion.div>
          
        </div>
      </div>
    </section>
  )
}
