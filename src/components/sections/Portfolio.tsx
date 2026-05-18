'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ArrowRight, ExternalLink } from 'lucide-react'

const categories = ['All', 'Web Development', 'E-commerce', 'Automation', 'SaaS']

const projects = [
  {
    id: 1,
    title: 'Aura Fashion E-commerce',
    description: 'A high-converting headless Shopify platform built for a premium fashion brand.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1600508513258-00d9841f3b39?q=80&w=1000&auto=format&fit=crop',
    tech: ['Next.js', 'Shopify', 'Tailwind'],
    metrics: [
      { label: 'Sales Increase', value: '150', suffix: '%' },
      { label: 'Load Time', value: '0.8', suffix: 's' }
    ],
  },
  {
    id: 2,
    title: 'HealthSync Dashboard',
    description: 'Secure, real-time analytics dashboard for healthcare providers to manage patient data.',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    tech: ['React', 'Node.js', 'PostgreSQL'],
    metrics: [
      { label: 'Active Users', value: '10', suffix: 'k+' },
      { label: 'Efficiency', value: '40', suffix: '%' }
    ],
  },
  {
    id: 3,
    title: 'FinEdge Banking App',
    description: 'Cross-platform mobile application for modern fintech banking and investments.',
    category: 'Web Development',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    tech: ['React Native', 'Firebase', 'Stripe'],
    metrics: [
      { label: 'Downloads', value: '500', suffix: 'k' },
      { label: 'Rating', value: '4.9', suffix: '/5' }
    ],
  },
  {
    id: 4,
    title: 'AutoFlow ERP Pipeline',
    description: 'Custom business process automation tool integrating legacy systems into a unified workflow.',
    category: 'Automation',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    tech: ['Python', 'AWS', 'Vue.js'],
    metrics: [
      { label: 'Time Saved', value: '200', suffix: 'hrs/wk' },
      { label: 'ROI', value: '300', suffix: '%' }
    ],
  },
]

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('All')

  const filteredProjects = projects.filter(
    (project) => activeTab === 'All' || project.category === activeTab
  )

  return (
    <section id="portfolio" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-primary-500/20 to-transparent blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-accent-cyan/10 to-transparent blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent-cyan to-primary-500 bg-clip-text text-transparent mb-4"
          >
            Featured Projects
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg max-w-2xl mx-auto"
          >
            See the impact we've created for our clients through innovative technology and design.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className="relative px-6 py-2 text-sm md:text-base font-medium rounded-full transition-colors duration-300 z-10"
            >
              <span className={`relative z-10 ${activeTab === category ? 'text-dark-950' : 'text-gray-400 hover:text-white'}`}>
                {category}
              </span>
              {activeTab === category && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-accent-cyan rounded-full shadow-[0_0_15px_rgba(0,217,255,0.4)]"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="group relative bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-accent-cyan/30 transition-all duration-500 hover:shadow-[0_10px_40px_rgba(0,217,255,0.15)]"
              >
                {/* Image Section */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-dark-950/40 group-hover:bg-dark-950/20 transition-colors duration-500" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-dark-950/80 backdrop-blur-md rounded-full border border-white/10 text-xs font-semibold text-accent-cyan">
                    {project.category}
                  </div>

                  {/* Hover Overlay with Tech Stack Icons */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-dark-900/60 backdrop-blur-sm">
                    <div className="flex gap-4">
                      {project.tech.map((t) => (
                        <div key={t} className="w-12 h-12 rounded-full bg-dark-800 flex items-center justify-center border border-accent-cyan/30 text-white text-xs font-bold transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:scale-110 hover:border-accent-cyan hover:shadow-[0_0_15px_rgba(0,217,255,0.4)]">
                          {t[0]} {/* Placeholder for real tech icons */}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((t) => (
                      <span key={t} className="px-2 py-1 text-xs font-medium text-gray-300 bg-white/5 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-gray-400 mb-6 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-8 py-4 border-y border-white/5">
                    {project.metrics.map((metric, idx) => (
                      <div key={idx}>
                        <div className="text-accent-cyan font-mono font-bold text-2xl flex items-baseline">
                          <motion.span
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.1 * idx }}
                          >
                            {metric.value}
                          </motion.span>
                          <span className="text-lg ml-1">{metric.suffix}</span>
                        </div>
                        <div className="text-xs text-gray-500 uppercase tracking-wider mt-1">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <button className="flex items-center text-accent-cyan font-semibold group/btn">
                    View Case Study
                    <ArrowRight className="w-4 h-4 ml-2 transform group-hover/btn:translate-x-2 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
