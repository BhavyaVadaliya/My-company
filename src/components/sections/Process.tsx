'use client'

import { motion } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Search, Palette, Terminal, CheckSquare, Rocket, Headset } from 'lucide-react'

const steps = [
  {
    id: '01',
    title: 'Discovery & Planning',
    description: 'We understand your goals, analyze requirements, and create a detailed project roadmap.',
    icon: Search,
    color: 'from-blue-500 to-cyan-400',
    hoverAnimation: 'zoom',
  },
  {
    id: '02',
    title: 'Design & Prototyping',
    description: 'Create beautiful, user-centric designs and interactive prototypes for approval.',
    icon: Palette,
    color: 'from-purple-500 to-pink-500',
    hoverAnimation: 'shake',
  },
  {
    id: '03',
    title: 'Development & Building',
    description: 'Build robust, scalable applications using cutting-edge technologies.',
    icon: Terminal,
    color: 'from-cyan-400 to-emerald-400',
    hoverAnimation: 'pulse',
  },
  {
    id: '04',
    title: 'Quality Assurance & Testing',
    description: 'Rigorous testing across all devices and browsers to ensure perfection.',
    icon: CheckSquare,
    color: 'from-emerald-400 to-teal-500',
    hoverAnimation: 'check',
  },
  {
    id: '05',
    title: 'Launch & Deployment',
    description: 'Smooth deployment with zero downtime and comprehensive monitoring setup.',
    icon: Rocket,
    color: 'from-orange-500 to-red-500',
    hoverAnimation: 'launch',
  },
  {
    id: '06',
    title: '24/7 Support & Maintenance',
    description: 'Ongoing support, updates, and optimization for continued success.',
    icon: Headset,
    color: 'from-blue-500 to-indigo-500',
    hoverAnimation: 'waves',
  },
]

export const Process = () => {
  return (
    <section id="process" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Our Development Process"
          subtitle="Transparent, proven methodology for project success"
        />

        <div className="relative mt-20 max-w-4xl mx-auto">
          {/* Central Vertical Line */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 transform md:-translate-x-1/2 rounded-full overflow-hidden">
            <motion.div
              className="absolute top-0 left-0 right-0 w-full bg-gradient-to-b from-accent-cyan via-purple-500 to-primary-500 rounded-full"
              initial={{ height: 0 }}
              whileInView={{ height: '100%' }}
              viewport={{ once: true, margin: "-20%" }}
              transition={{ duration: 3, ease: 'easeInOut' }}
            />
          </div>

          <div className="space-y-12 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0
              const Icon = step.icon

              return (
                <div key={step.id} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} group`}>
                  
                  {/* Desktop Empty Space for Grid Alignment */}
                  <div className="hidden md:block w-5/12" />

                  {/* Central Node */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center">
                    <motion.div
                      className={`w-14 h-14 rounded-full bg-dark-950 border-4 border-dark-900 flex items-center justify-center z-20 group-hover:shadow-[0_0_20px_rgba(0,217,255,0.5)] transition-all duration-300 relative`}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.5, delay: index * 0.2 }}
                    >
                      {/* Inner glowing circle */}
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-br ${step.color} opacity-20 group-hover:opacity-100 transition-opacity duration-300`} />
                      <span className="text-white font-bold font-mono text-sm relative z-10">{step.id}</span>
                    </motion.div>
                  </div>

                  {/* Content Card */}
                  <motion.div
                    className="w-full md:w-5/12 ml-20 md:ml-0"
                    initial={{ opacity: 0, x: isEven ? -50 : 50, y: 30 }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                  >
                    <div className={`p-8 rounded-2xl bg-dark-800/50 backdrop-blur-md border border-white/5 hover:border-accent-cyan/30 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_15px_30px_rgba(0,0,0,0.3)] relative overflow-hidden group/card`}>
                      
                      {/* Subtle hover background gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover/card:opacity-5 transition-opacity duration-500`} />

                      {/* Icon with specific animation */}
                      <div className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center bg-white/5 text-white group-hover/card:text-accent-cyan transition-colors duration-300 relative`}>
                        <motion.div
                          variants={{
                            hover: {
                              scale: step.hoverAnimation === 'zoom' ? [1, 1.2, 1] : 1,
                              rotate: step.hoverAnimation === 'shake' ? [0, -10, 10, -10, 10, 0] : 0,
                              y: step.hoverAnimation === 'launch' ? [0, -10, 0] : 0,
                            }
                          }}
                          transition={{
                            duration: 0.5,
                            repeat: step.hoverAnimation === 'launch' ? Infinity : 0
                          }}
                        >
                          <Icon className="w-6 h-6" />
                        </motion.div>
                        
                        {/* Custom effects based on type */}
                        {step.hoverAnimation === 'waves' && (
                          <>
                            <div className="absolute inset-0 rounded-xl border border-accent-cyan opacity-0 group-hover/card:animate-ping" style={{ animationDuration: '2s' }} />
                          </>
                        )}
                        {step.hoverAnimation === 'launch' && (
                          <motion.div 
                            className="absolute -bottom-2 w-2 h-4 bg-orange-500 blur-sm rounded-full opacity-0 group-hover/card:opacity-100" 
                            animate={{ height: [0, 10, 0], opacity: [0, 1, 0] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          />
                        )}
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>
                      <p className="text-gray-400 leading-relaxed">{step.description}</p>
                    </div>
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
