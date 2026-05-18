'use client'

import { motion, Variants } from 'framer-motion'
import { SectionTitle } from '@/components/common/SectionTitle'
import { Code2, MonitorPlay, ShoppingCart, Atom, Settings, Smartphone } from 'lucide-react'

const services = [
  {
    icon: Code2,
    title: 'Custom Website Development',
    description: 'Stunning, fast, and conversion-optimized websites built with latest technologies',
    hoverAnimation: 'rotate', // icon rotates 360
  },
  {
    icon: MonitorPlay,
    title: 'Web Applications & SaaS',
    description: 'Scalable web applications and SaaS platforms for complex business requirements',
    hoverAnimation: 'float', // floating on hover
  },
  {
    icon: ShoppingCart,
    title: 'E-commerce & Shopify',
    description: 'Full-featured online stores with payment integration, inventory management, and optimization',
    hoverAnimation: 'bounce', // coins bouncing
  },
  {
    icon: Atom,
    title: 'React.js Development',
    description: 'Modern, interactive UIs built with React for seamless user experiences',
    hoverAnimation: 'spin', // electrons orbit
  },
  {
    icon: Settings,
    title: 'Business Process Automation',
    description: 'Streamline operations with intelligent automation solutions and workflows',
    hoverAnimation: 'spin-slow', // gears rotate smoothly
  },
  {
    icon: Smartphone,
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications for iOS and Android',
    hoverAnimation: 'pulse', // app bouncing inside
  },
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const cardVariants: Variants = {
  hidden: { y: 50, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring', stiffness: 80, damping: 20 },
  },
}

export const Services = () => {
  return (
    <section id="services" className="relative py-32 bg-dark-950 overflow-hidden">
      {/* Background Particles & Mesh */}
      <div className="absolute inset-0 z-0 opacity-30">
        <div className="absolute inset-0 bg-[url('/images/mesh-gradient.svg')] bg-cover bg-center opacity-20 mix-blend-screen" />
        {/* Subtle moving dots */}
        <motion.div
          className="absolute w-[500px] h-[500px] bg-accent-cyan/10 rounded-full blur-[120px]"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ top: '10%', left: '-10%' }}
        />
        <motion.div
          className="absolute w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px]"
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          style={{ bottom: '10%', right: '-5%' }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <SectionTitle
          title="Our Comprehensive Services"
          subtitle="We deliver world-class digital solutions tailored to your business needs"
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                className="group relative p-8 rounded-2xl bg-dark-900/50 backdrop-blur-lg border border-white/5 transition-all duration-500 hover:-translate-y-2 hover:bg-dark-800/80 hover:shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
              >
                {/* Cyan Bottom Border that illuminates on hover */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-cyan to-primary-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-2xl shadow-[0_0_20px_rgba(0,217,255,0.5)]" />

                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-cyan/20 flex items-center justify-center border border-accent-cyan/20 group-hover:border-accent-cyan/50 transition-colors duration-300">
                    <motion.div
                      variants={{
                        hover: {
                          rotate: service.hoverAnimation === 'rotate' ? 360 : 0,
                          rotateZ: service.hoverAnimation === 'spin' || service.hoverAnimation === 'spin-slow' ? 360 : 0,
                          y: service.hoverAnimation === 'float' || service.hoverAnimation === 'bounce' ? [-5, 5, -5] : 0,
                          scale: service.hoverAnimation === 'pulse' ? [1, 1.1, 1] : 1,
                        }
                      }}
                      transition={{
                        duration: service.hoverAnimation === 'spin-slow' ? 4 : service.hoverAnimation === 'float' ? 2 : 0.6,
                        repeat: service.hoverAnimation === 'float' || service.hoverAnimation === 'bounce' || service.hoverAnimation === 'pulse' ? Infinity : 0,
                        ease: "linear"
                      }}
                    >
                      <Icon className="w-8 h-8 text-accent-cyan drop-shadow-[0_0_10px_rgba(0,217,255,0.5)] group-hover:text-white transition-colors duration-300" />
                    </motion.div>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-accent-cyan transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300 transition-colors duration-300">
                  {service.description}
                </p>

                {/* Counter effect specifically for E-commerce as requested */}
                {index === 2 && (
                  <div className="mt-6 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-accent-cyan font-mono font-bold text-lg">+</span>
                    <motion.span
                      className="text-white font-mono font-bold text-lg"
                      variants={{
                        hover: {
                          opacity: 1,
                          transition: { duration: 1 }
                        }
                      }}
                    >
                      500
                    </motion.span>
                    <span className="text-gray-500 font-mono text-sm ml-2">Stores Launched</span>
                  </div>
                )}
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
