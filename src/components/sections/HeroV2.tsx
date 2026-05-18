'use client'

import { motion } from 'framer-motion'
import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

export const HeroV2 = () => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Title slide-up animation
    gsap.from(titleRef.current, {
      opacity: 0,
      y: 50,
      duration: 0.8,
      ease: 'power3.out',
    })

    // Subtitle fade-in
    gsap.from(subtitleRef.current, {
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
      ease: 'power3.out',
    })

    // CTA buttons fade-in
    if (ctaRef.current) {
      gsap.from(ctaRef.current.querySelectorAll('a'), {
        opacity: 0,
        y: 20,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.4,
        ease: 'power3.out',
      })
    }

    // Parallax background
    gsap.to(bgRef.current, {
      y: (window.innerHeight * 0.3) / 2,
      scrollTrigger: {
        trigger: bgRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.5,
      },
    })
  }, [])

  return (
    <section className='relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20'>
      {/* Animated background shapes */}
      <div
        ref={bgRef}
        className='absolute inset-0 opacity-5'
      >
        <div className='absolute top-20 left-10 w-96 h-96 bg-brand-500 rounded-full blur-3xl' />
        <div className='absolute bottom-20 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl' />
      </div>

      {/* Content */}
      <div className='relative z-10 max-w-4xl mx-auto px-4 text-center'>
        {/* Main heading */}
        <h1
          ref={titleRef}
          className='text-5xl md:text-7xl font-display font-bold text-neutral-text mb-6 leading-tight'
        >
          Transform Your Business With{' '}
          <span className='bg-gradient-to-r from-brand-500 to-accent-500 bg-clip-text text-transparent'>
            Cutting-Edge Digital Solutions
          </span>
        </h1>

        {/* Subheading */}
        <p
          ref={subtitleRef}
          className='text-lg md:text-xl text-neutral-light mb-8 max-w-2xl mx-auto leading-relaxed'
        >
          From stunning websites to scalable applications, we deliver digital excellence for businesses ready to grow.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Link
            href='/contact'
            className='px-8 py-4 bg-brand-500 text-white font-semibold rounded-lg hover:bg-brand-600 transition-all shadow-button hover:shadow-card-hover'
          >
            Get Started Today
          </Link>
          <Link
            href='/services'
            className='px-8 py-4 bg-white text-brand-500 font-semibold rounded-lg border-2 border-brand-500 hover:bg-brand-50 transition-all'
          >
            View Our Work
          </Link>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className='absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center'
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className='text-sm text-neutral-light mb-2'>Scroll to explore</p>
          <svg
            className='w-6 h-6 text-brand-500'
            fill='none'
            strokeLinecap='round'
            strokeLinejoin='round'
            strokeWidth='2'
            viewBox='0 0 24 24'
            stroke='currentColor'
          >
            <path d='M19 14l-7 7m0 0l-7-7m7 7V3'></path>
          </svg>
        </motion.div>
      </div>
    </section>
  )
}
