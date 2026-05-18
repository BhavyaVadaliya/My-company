'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    icon: '🌐',
    title: 'Custom Website Development',
    description: 'Stunning, fast, and conversion-optimized websites built with latest technologies',
  },
  {
    icon: '⚛️',
    title: 'React Development',
    description: 'Modern, interactive UIs built with React for seamless user experiences',
  },
  {
    icon: '🛒',
    title: 'E-commerce Solutions',
    description: 'Full-featured online stores with payment integration and optimization',
  },
  {
    icon: '🤖',
    title: 'Business Automation',
    description: 'Streamline operations with intelligent automation solutions',
  },
  {
    icon: '📱',
    title: 'Mobile Development',
    description: 'Native and cross-platform applications for iOS and Android',
  },
  {
    icon: '🏪',
    title: 'Shopify Development',
    description: 'Shopify stores optimized for conversions and scalability',
  },
]

export const ServicesV2 = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    // Stagger cards animation
    gsap.from(cardsRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    // Add hover animations
    cardsRef.current.forEach((card) => {
      if (!card) return

      const onMouseEnter = () => {
        gsap.to(card, {
          y: -10,
          boxShadow: '0 20px 40px rgba(0, 102, 255, 0.15)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      const onMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      card.addEventListener('mouseenter', onMouseEnter)
      card.addEventListener('mouseleave', onMouseLeave)

      return () => {
        card.removeEventListener('mouseenter', onMouseEnter)
        card.removeEventListener('mouseleave', onMouseLeave)
      }
    })
  }, [])

  return (
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Section Header */}
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-neutral-text mb-4'>
            Our Comprehensive Services
          </h2>
          <p className='text-lg text-neutral-light max-w-2xl mx-auto'>
            We deliver world-class digital solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={containerRef}
          className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {services.map((service, index) => (
            <div
              key={index}
              ref={(el) => {
                cardsRef.current[index] = el
              }}
              className='p-8 bg-white rounded-xl border border-neutral-200 hover:border-brand-500 transition-colors shadow-card'
            >
              <div className='text-5xl mb-4'>{service.icon}</div>
              <h3 className='text-xl font-bold text-neutral-text mb-3'>
                {service.title}
              </h3>
              <p className='text-neutral-light leading-relaxed'>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
