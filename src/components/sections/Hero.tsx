'use client'

import { motion, useScroll, useTransform, Variants } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Image from 'next/image'

export const Hero = () => {
  const { scrollY } = useScroll()
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300])
  const opacityParallax = useTransform(scrollY, [0, 500], [1, 0])

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  }

  const itemVariants: Variants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 80, damping: 20 },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-900 pt-20">
      {/* Animated Gradient Mesh Background */}
      <motion.div
        className="absolute inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle at 20% 30%, rgba(0, 217, 255, 0.4) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(139, 0, 255, 0.3) 0%, transparent 50%), radial-gradient(circle at 50% 50%, rgba(0, 136, 255, 0.2) 0%, transparent 60%)',
          filter: 'blur(60px)'
        }}
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`circle-${i}`}
            className="absolute rounded-full bg-accent-cyan/20 blur-sm"
            style={{
              width: Math.random() * 20 + 5,
              height: Math.random() * 20 + 5,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -100, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0.1, 0.5, 0.1],
            }}
            transition={{
              duration: Math.random() * 10 + 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
        {/* Floating Geometric Triangles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`triangle-${i}`}
            className="absolute border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-b-[20px] border-b-primary-500/20"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
            }}
            animate={{
              rotate: '360deg',
              y: [0, -50, 0],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
          />
        ))}
      </div>

      {/* Main Content Grid */}
      <motion.div
        className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y: yParallax, opacity: opacityParallax }}
      >
        {/* Left Text Column */}
        <div className="text-left max-w-2xl">
          <motion.h1
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
            variants={itemVariants}
          >
            <span className="relative inline-block">
              Transform Your Business
              {/* Animated reveal line */}
              <motion.span
                className="absolute -bottom-2 left-0 h-2 bg-gradient-to-r from-accent-cyan to-primary-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
              />
            </span>
            <br />
            With <span className="bg-gradient-to-r from-accent-cyan via-blue-400 to-purple-400 bg-clip-text text-transparent">Cutting-Edge</span> Digital Solutions
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-medium"
            variants={itemVariants}
          >
            Website Development • App Building • E-commerce • Automation • React • Shopify Solutions
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-5"
            variants={itemVariants}
          >
            <Button
              className="text-lg px-8 py-4 bg-accent-cyan hover:bg-cyan-400 text-dark-950 font-bold border-none transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,217,255,0.6)]"
            >
              Get Started Today
            </Button>
            <Button
              variant="outline"
              className="text-lg px-8 py-4 border-2 border-accent-cyan text-white hover:bg-accent-cyan hover:text-dark-950 transition-all duration-300"
            >
              View Our Work
            </Button>
          </motion.div>
        </div>

        {/* Right 3D Illustration Column */}
        <motion.div
          className="relative hidden lg:flex justify-center items-center"
          variants={itemVariants}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="relative w-full aspect-square max-w-[600px]">
            {/* Soft glow behind the image */}
            <div className="absolute inset-0 bg-accent-cyan/20 blur-[100px] rounded-full" />
            <Image
              src="/images/tech-sphere.png"
              alt="Floating 3D Tech Nodes"
              fill
              className="object-contain drop-shadow-[0_0_30px_rgba(0,217,255,0.4)]"
              priority
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom Wave Transition */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[80px] text-dark-950"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          <path
            d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118,130.42,120.3,191.6,102.72Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </section>
  )
}
