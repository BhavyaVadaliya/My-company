'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Home, Compass, MessageSquare } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-dark-950 flex flex-col items-center justify-center relative overflow-hidden pt-20">
      {/* Background Decor */}
      <motion.div
        className="absolute inset-0 z-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 40%, rgba(0, 217, 255, 0.15) 0%, transparent 50%), radial-gradient(circle at 50% 60%, rgba(139, 0, 255, 0.1) 0%, transparent 50%)',
          filter: 'blur(40px)'
        }}
        animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/20 blur-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, Math.random() * -100 - 50, 0],
              x: [0, Math.random() * 50 - 25, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 5 + Math.random() * 10,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-2xl mx-auto">
        {/* Animated 404 */}
        <motion.div
          className="text-[150px] md:text-[200px] font-black leading-none bg-gradient-to-br from-accent-cyan via-blue-500 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_50px_rgba(0,217,255,0.3)] select-none"
          animate={{ y: [-10, 10, -10] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          404
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-white mb-4 mt-8"
        >
          Page Not Found
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-gray-400 mb-12"
        >
          Sorry, the page you're looking for doesn't exist or has been moved into the digital void.
        </motion.p>

        {/* Navigation Options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
        >
          <Link href="/">
            <Button className="w-full sm:w-auto px-8 bg-accent-cyan text-dark-950 font-bold hover:bg-cyan-400 shadow-[0_0_20px_rgba(0,217,255,0.4)] group">
              <Home className="w-4 h-4 mr-2 group-hover:-translate-y-1 transition-transform" /> Back to Home
            </Button>
          </Link>
          <Link href="/services">
            <Button variant="outline" className="w-full sm:w-auto px-8 border-white/20 text-white hover:border-accent-cyan group">
              <Compass className="w-4 h-4 mr-2 group-hover:rotate-45 transition-transform" /> View Our Services
            </Button>
          </Link>
          <Link href="/contact">
            <Button variant="outline" className="w-full sm:w-auto px-8 border-white/20 text-white hover:border-purple-500 group">
              <MessageSquare className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" /> Contact Support
            </Button>
          </Link>
        </motion.div>

        {/* Suggestions */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="border-t border-white/10 pt-8"
        >
          <p className="text-gray-500 text-sm font-semibold uppercase tracking-wider mb-4">You might also like:</p>
          <div className="flex flex-wrap justify-center gap-6 text-gray-400">
            {['Portfolio', 'About Us', 'Blog', 'Pricing'].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(' ', '-')}`}
                className="hover:text-accent-cyan transition-colors relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-accent-cyan transition-all group-hover:w-full" />
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
