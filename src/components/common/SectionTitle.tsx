'use client'

import { motion } from 'framer-motion'

interface SectionTitleProps {
  title: string
  subtitle?: string
  className?: string
}

export const SectionTitle = ({
  title,
  subtitle,
  className = '',
}: SectionTitleProps) => {
  return (
    <motion.div
      className={`text-center mb-16 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <motion.h2
        className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 bg-clip-text text-transparent mb-4'
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          className='text-lg text-gray-400 max-w-2xl mx-auto'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
        >
          {subtitle}
        </motion.p>
      )}

      <motion.div
        className='h-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full w-20 mx-auto mt-6'
        initial={{ width: 0 }}
        whileInView={{ width: 80 }}
        transition={{ delay: 0.6, duration: 0.8 }}
        viewport={{ once: true }}
      />
    </motion.div>
  )
}
