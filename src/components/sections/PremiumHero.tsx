'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import Link from 'next/link'

export const PremiumHero = () => {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const subtitleRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Master timeline for hero
    const tl = gsap.timeline()

    // Background animation
    if (bgRef.current) {
      gsap.to(bgRef.current, {
        backgroundPosition: '100% 100%',
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true,
      })
    }

    // Title animation
    if (titleRef.current) {
      tl.from(titleRef.current, {
        opacity: 0,
        y: 100,
        duration: 1.2,
        ease: 'power3.out',
      })
    }

    // Subtitle animation
    if (subtitleRef.current) {
      tl.from(
        subtitleRef.current,
        {
          opacity: 0,
          y: 80,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.8'
      )
    }

    // Buttons animation
    if (buttonsRef.current) {
      tl.from(
        buttonsRef.current.querySelectorAll('a'),
        {
          opacity: 0,
          y: 60,
          duration: 0.8,
          stagger: 0.15,
          ease: 'back.out(1.7)',
        },
        '-=0.6'
      )
    }
  }, [])

  return (
    <section className='relative min-h-screen w-full overflow-hidden bg-white flex items-center justify-center'>
      {/* Animated gradient background */}
      <div
        ref={bgRef}
        className='absolute inset-0 bg-gradient-hero'
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(14, 165, 233, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(251, 191, 36, 0.1) 0%, transparent 50%)',
          backgroundSize: '200% 200%',
        }}
      />

      {/* Floating elements */}
      <div className='absolute top-20 right-20 w-72 h-72 rounded-full bg-primary-500/5 blur-3xl animate-float-slow' />
      <div className='absolute bottom-20 left-20 w-96 h-96 rounded-full bg-accent-400/5 blur-3xl animate-float-slow' style={{ animationDelay: '2s' }} />

      {/* Content */}
      <div className='relative z-10 max-w-5xl mx-auto px-4 text-center py-20'>
        {/* Main heading */}
        <h1
          ref={titleRef}
          className='text-6xl md:text-7xl lg:text-8xl font-display font-bold text-dark-900 mb-6 leading-tight tracking-tight'
        >
          Transform Your Business With{' '}
          <span className='bg-gradient-to-r from-primary-500 via-primary-400 to-accent-500 bg-clip-text text-transparent'>
            Cutting-Edge Digital
          </span>
          {' '}Solutions
        </h1>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className='text-lg md:text-xl lg:text-2xl text-dark-800/70 mb-12 max-w-3xl mx-auto leading-relaxed font-light'
        >
          From stunning websites to scalable applications, we deliver digital excellence for businesses ready to grow
        </p>

        {/* CTA Buttons */}
        <div ref={buttonsRef} className='flex flex-col sm:flex-row gap-6 justify-center items-center'>
          <Link
            href='/contact'
            className='px-10 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-lg hover:shadow-card-hover transition-all duration-300 text-lg'
          >
            Get Started Today →
          </Link>
          <Link
            href='/services'
            className='px-10 py-4 border-2 border-primary-500 text-primary-500 font-semibold rounded-lg hover:bg-primary-50 transition-all duration-300 text-lg'
          >
            View Our Services
          </Link>
        </div>

        {/* Scroll indicator */}
        <div className='mt-20 flex justify-center'>
          <div className='animate-bounce'>
            <svg
              className='w-8 h-8 text-primary-500'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={2}
                d='M19 14l-7 7m0 0l-7-7m7 7V3'
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
