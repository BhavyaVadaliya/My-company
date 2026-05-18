'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import { useStaggerReveal } from '@/lib/gsap-animations'

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc',
    role: 'CEO',
    image: '👩💼',
    text: 'The team delivered an exceptional website that increased our conversions by 35%. Highly professional!',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'Global Solutions',
    role: 'Founder',
    image: '👨💼',
    text: "Best development team we've worked with. They understood our vision perfectly and delivered on time.",
    rating: 5,
  },
  {
    name: 'Emma Williams',
    company: 'Fashion & Co',
    role: 'Marketing Director',
    image: '👩🔬',
    text: 'Exceptional attention to detail. Our e-commerce platform is fast, beautiful, and converting customers.',
    rating: 5,
  },
]

export const ScrollTestimonials = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // Stagger reveal
  useStaggerReveal(containerRef, '.testimonial-card', 0.15, 'top 60%')

  // Hover animations using a standard useEffect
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
    <section className='relative py-32 bg-white overflow-hidden'>
      {/* Background decoration */}
      <div className='absolute top-1/2 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl translate-x-1/2' />

      <div className='max-w-7xl mx-auto px-4 relative z-10'>
        {/* Header */}
        <div className='text-center mb-20'>
          <h2 className='text-5xl md:text-6xl font-display font-bold text-dark-900 mb-6'>
            What Our Clients Say
          </h2>
          <p className='text-xl text-dark-800/60 max-w-2xl mx-auto'>
            Real feedback from businesses we've transformed
          </p>
        </div>

        {/* Testimonials grid */}
        <div
          ref={containerRef}
          className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className='testimonial-card p-8 bg-light-50 rounded-2xl border border-light-200 hover:border-primary-500 transition-all duration-300'
            >
              {/* Stars */}
              <div className='flex gap-1 mb-6'>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className='text-2xl'>⭐</span>
                ))}
              </div>

              {/* Quote */}
              <p className='text-dark-800 mb-6 leading-relaxed italic'>
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className='flex items-center gap-4'>
                <div className='text-4xl'>{testimonial.image}</div>
                <div>
                  <h4 className='font-bold text-dark-900'>{testimonial.name}</h4>
                  <p className='text-sm text-dark-800/60'>{testimonial.role}</p>
                  <p className='text-sm text-primary-500 font-semibold'>
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
