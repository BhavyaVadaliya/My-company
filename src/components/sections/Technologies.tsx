'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { 
  Atom, LayoutTemplate, Triangle, Box, Brush, Code, 
  Hexagon, FileCode2, Database, Coffee, Settings, Terminal,
  Leaf, Cloud, Flame, Container, GitBranch, ShoppingBag, 
  ShoppingCart, CreditCard, Cuboid
} from 'lucide-react'

const categories = ['Frontend', 'Backend', 'Database & Tools', 'E-Commerce']

const technologies = {
  'Frontend': [
    { name: 'React', icon: Atom, level: '98%', color: 'text-cyan-400', hoverColor: 'group-hover:text-cyan-400' },
    { name: 'Vue.js', icon: Triangle, level: '90%', color: 'text-emerald-400', hoverColor: 'group-hover:text-emerald-400' },
    { name: 'Angular', icon: LayoutTemplate, level: '85%', color: 'text-red-500', hoverColor: 'group-hover:text-red-500' },
    { name: 'Next.js', icon: Box, level: '95%', color: 'text-white', hoverColor: 'group-hover:text-white' },
    { name: 'Tailwind CSS', icon: Brush, level: '98%', color: 'text-cyan-300', hoverColor: 'group-hover:text-cyan-300' },
    { name: 'TypeScript', icon: Code, level: '95%', color: 'text-blue-500', hoverColor: 'group-hover:text-blue-500' },
  ],
  'Backend': [
    { name: 'Node.js', icon: Hexagon, level: '95%', color: 'text-green-500', hoverColor: 'group-hover:text-green-500' },
    { name: 'Python', icon: FileCode2, level: '90%', color: 'text-yellow-400', hoverColor: 'group-hover:text-yellow-400' },
    { name: 'PHP', icon: Terminal, level: '85%', color: 'text-indigo-400', hoverColor: 'group-hover:text-indigo-400' },
    { name: 'Java', icon: Coffee, level: '80%', color: 'text-red-400', hoverColor: 'group-hover:text-red-400' },
    { name: 'C# .NET', icon: Settings, level: '85%', color: 'text-purple-500', hoverColor: 'group-hover:text-purple-500' },
    { name: 'Express.js', icon: Code, level: '95%', color: 'text-gray-300', hoverColor: 'group-hover:text-gray-300' },
  ],
  'Database & Tools': [
    { name: 'MongoDB', icon: Leaf, level: '92%', color: 'text-green-500', hoverColor: 'group-hover:text-green-500' },
    { name: 'PostgreSQL', icon: Database, level: '90%', color: 'text-blue-400', hoverColor: 'group-hover:text-blue-400' },
    { name: 'Firebase', icon: Flame, level: '88%', color: 'text-orange-400', hoverColor: 'group-hover:text-orange-400' },
    { name: 'AWS', icon: Cloud, level: '85%', color: 'text-orange-500', hoverColor: 'group-hover:text-orange-500' },
    { name: 'Docker', icon: Container, level: '80%', color: 'text-blue-500', hoverColor: 'group-hover:text-blue-500' },
    { name: 'Git', icon: GitBranch, level: '98%', color: 'text-orange-600', hoverColor: 'group-hover:text-orange-600' },
  ],
  'E-Commerce': [
    { name: 'Shopify', icon: ShoppingBag, level: '98%', color: 'text-green-400', hoverColor: 'group-hover:text-green-400' },
    { name: 'WooCommerce', icon: ShoppingCart, level: '90%', color: 'text-purple-400', hoverColor: 'group-hover:text-purple-400' },
    { name: 'Magento', icon: Cuboid, level: '80%', color: 'text-orange-500', hoverColor: 'group-hover:text-orange-500' },
    { name: 'Stripe API', icon: CreditCard, level: '95%', color: 'text-indigo-400', hoverColor: 'group-hover:text-indigo-400' },
  ],
}

export const Technologies = () => {
  const [activeCategory, setActiveCategory] = useState('Frontend')

  return (
    <section id="technologies" className="relative py-32 bg-dark-950 overflow-hidden">
      {/* Circuit Board Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300D9FF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Background Glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Technology We Master"
          subtitle="Built with industry-leading tools and frameworks"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16 mt-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-accent-cyan text-dark-950 shadow-[0_0_20px_rgba(0,217,255,0.4)]'
                  : 'bg-dark-800 text-gray-400 hover:text-white border border-white/5 hover:border-accent-cyan/50'
              }`}
            >
              {category.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Tech Grid */}
        <motion.div layout className="min-h-[400px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-center"
            >
              {technologies[activeCategory as keyof typeof technologies].map((tech, index) => {
                const Icon = tech.icon
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: index * 0.1,
                      type: 'spring',
                      stiffness: 100
                    }}
                    className="group relative"
                  >
                    {/* Floating Animation Wrapper */}
                    <motion.div
                      animate={{ y: [0, -8, 0] }}
                      transition={{
                        duration: 3 + ((index * 13) % 2),
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: ((index * 17) % 20) / 10
                      }}
                      className="bg-dark-800/80 backdrop-blur-sm border border-white/5 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 transition-all duration-300 group-hover:bg-dark-800 group-hover:border-accent-cyan/50 group-hover:shadow-[0_0_30px_rgba(0,217,255,0.2)] group-hover:-translate-y-2 cursor-default h-full aspect-square relative overflow-hidden"
                    >
                      {/* Hover Gradient Background */}
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-accent-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      
                      {/* Icon */}
                      <Icon className={`w-12 h-12 text-gray-400 ${tech.hoverColor} transition-colors duration-300 drop-shadow-lg group-hover:scale-110 z-10`} />
                      
                      {/* Tech Name */}
                      <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors text-center z-10">
                        {tech.name}
                      </span>

                      {/* Tooltip (Proficiency) */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-accent-cyan text-dark-950 text-xs font-bold py-1 px-3 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 whitespace-nowrap shadow-[0_0_15px_rgba(0,217,255,0.5)] z-20">
                        Expertise: {tech.level}
                        <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-accent-cyan rotate-45" />
                      </div>

                      {/* Subtle connection dots on hover */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                        <div className="w-1 h-1 rounded-full bg-accent-cyan animate-ping" />
                        <div className="w-1 h-1 rounded-full bg-accent-cyan animate-ping" style={{ animationDelay: '0.2s' }} />
                        <div className="w-1 h-1 rounded-full bg-accent-cyan animate-ping" style={{ animationDelay: '0.4s' }} />
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
