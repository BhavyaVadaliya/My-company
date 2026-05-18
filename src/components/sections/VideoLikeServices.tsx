'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useStaggerReveal } from '@/lib/gsap-animations'

const services = [
  {
    icon: '🌐',
    number: '01',
    title: 'Custom Website Development',
    description: 'Stunning, fast, and conversion-optimized websites built with latest technologies',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: '⚛️',
    number: '02',
    title: 'React Development',
    description: 'Modern, interactive UIs built with React for seamless user experiences',
    color: 'from-accent-500 to-accent-600',
  },
  {
    icon: '🛒',
    number: '03',
    title: 'E-commerce Solutions',
    description: 'Full-featured online stores with payment integration and optimization',
    color: 'from-primary-400 to-primary-500',
  },
  {
    icon: '🤖',
    number: '04',
    title: 'Business Automation',
    description: 'Streamline operations with intelligent automation solutions',
    color: 'from-accent-400 to-accent-500',
  },
  {
    icon: '📱',
    number: '05',
    title: 'Mobile Development',
    description: 'Native and cross-platform applications for iOS and Android',
    color: 'from-primary-500 to-primary-600',
  },
  {
    icon: '🏪',
    number: '06',
    title: 'Shopify Development',
    description: 'Shopify stores optimized for conversions and scalability',
    color: 'from-accent-500 to-accent-600',
  },
]

export const VideoLikeServices = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // Stagger reveal animation
  useStaggerReveal(containerRef, '.service-card', 0.12, 'top 60%')

  // Hover animation for each card inside a standard useEffect
  useEffect(() => {
    const cleanups: (() => void)[] = []

    cardRefs.current.forEach((card) => {
      if (!card) return

      const onMouseEnter = () => {
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 60px rgba(14, 165, 233, 0.15)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      const onMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      card.addEventListener('mouseenter', onMouseEnter)
      card.addEventListener('mouseleave', onMouseLeave)

      cleanups.push(() => {
        card.removeEventListener('mouseenter', onMouseEnter)
        card.removeEventListener('mouseleave', onMouseLeave)
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <section className='relative py-32 bg-light-50 overflow-hidden'>
      {/* Background decoration */}
      <div className='absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -translate-y-1/2' />

      <div className='max-w-7xl mx-auto px-4 relative z-10'>
        {/* Section header */}
        <div className='text-center mb-20'>
          <h2 className='text-5xl md:text-6xl font-display font-bold text-dark-900 mb-6'>
            Our Services
          </h2>
          <p className='text-xl text-dark-800/60 max-w-2xl mx-auto'>
            Comprehensive digital solutions tailored to your business needs
          </p>
        </div>

        {/* Services grid */}
        <div
          ref={containerRef}
          className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className='service-card group relative p-8 bg-white rounded-2xl border border-light-200 hover:border-primary-500 transition-all duration-300 shadow-md hover:shadow-card-hover'
            >
              {/* Number badge */}
              <div className={`absolute -top-4 -right-4 w-16 h-16 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg`}>
                {service.number}
              </div>

              {/* Icon */}
              <div className='text-5xl mb-6 group-hover:scale-110 transition-transform duration-300'>
                {service.icon}
              </div>

              {/* Content */}
              <h3 className='text-2xl font-bold text-dark-900 mb-3'>
                {service.title}
              </h3>
              <p className='text-dark-800/60 leading-relaxed'>
                {service.description}
              </p>

              {/* Hover line */}
              <div className='absolute bottom-0 left-0 h-1 bg-gradient-to-r from-primary-500 to-accent-500 group-hover:w-full transition-all duration-500 w-0' />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
