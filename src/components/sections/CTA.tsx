'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { PhoneCall, Mail, ShieldCheck } from 'lucide-react'

export const CTA = () => {
  return (
    <section className="relative py-24 overflow-hidden bg-dark-900 border-t border-white/5">
      {/* Animated background gradient mesh */}
      <motion.div
        className="absolute inset-0 z-0 opacity-40 mix-blend-screen"
        style={{
          background: 'radial-gradient(circle at 50% 50%, rgba(0, 217, 255, 0.2) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(139, 0, 255, 0.15) 0%, transparent 50%)',
          filter: 'blur(60px)'
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute top-10 left-[10%] w-20 h-20 rounded-full border border-accent-cyan/20"
          animate={{ y: [0, -30, 0], rotate: [0, 90, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute bottom-10 right-[15%] w-16 h-16 border border-purple-500/20 rotate-45"
          animate={{ y: [0, 40, 0], rotate: [45, 135, 45] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
        />
        {[...Array(10)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ y: [0, -20, 0], opacity: [0, 1, 0] }}
            transition={{ duration: 3 + Math.random() * 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight relative inline-block">
            Ready to Transform Your Business?
            <motion.span
              className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-accent-cyan to-primary-500"
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
            />
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 mt-8 font-medium">
            Let's create something amazing together. Start your project today.
          </p>
          <p className="text-lg text-gray-400 mb-12">
            Get a free consultation and project estimate
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <Button className="w-full sm:w-auto text-lg px-8 py-4 bg-accent-cyan hover:bg-cyan-400 text-dark-950 font-bold border-none transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,217,255,0.6)] hover:scale-105 group">
              <span className="flex items-center gap-2">
                Start Your Project
                <motion.span className="group-hover:translate-x-1 transition-transform">{'→'}</motion.span>
              </span>
            </Button>
            <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4 border-2 border-accent-cyan text-white hover:bg-accent-cyan hover:text-dark-950 transition-all duration-300 group">
              Schedule Free Consultation
            </Button>
          </div>

          <motion.div 
            className="flex flex-col md:flex-row items-center justify-center gap-8 text-gray-400"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-dark-800 border border-white/5">
              <ShieldCheck className="w-5 h-5 text-accent-cyan" />
              <span className="text-sm font-semibold">100% Satisfaction Guaranteed</span>
            </div>
            
            <div className="flex items-center gap-6">
              <a href="tel:+1234567890" className="flex items-center gap-2 hover:text-accent-cyan transition-colors group">
                <PhoneCall className="w-5 h-5 group-hover:animate-bounce" />
                <span className="text-sm">+1-800-123-4567</span>
              </a>
              <a href="mailto:info@yourcompany.com" className="flex items-center gap-2 hover:text-accent-cyan transition-colors group">
                <Mail className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
                <span className="text-sm">info@yourcompany.com</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave to Footer */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-20 transform translate-y-px">
        <svg
          className="relative block w-[calc(100%+1.3px)] h-[40px] text-dark-950"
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
