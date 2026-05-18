'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'TechStart Inc',
    image: '👩💼',
    text: 'The team delivered an exceptional website that increased our conversions by 35%. Highly professional and innovative.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    company: 'Global Solutions',
    image: '👨💼',
    text: "Best development team we've worked with. They understood our vision perfectly and delivered on time.",
    rating: 5,
  },
  {
    name: 'Emma Williams',
    company: 'Fashion & Co',
    image: '👩🔬',
    text: 'Exceptional attention to detail. Our e-commerce platform is fast, beautiful, and converting customers.',
    rating: 5,
  },
]

export const TestimonialsV2 = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    // Testimonial cards animation
    gsap.from(cardRefs.current, {
      opacity: 0,
      x: (index) => (index % 2 === 0 ? -40 : 40),
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    // Hover effects
    cardRefs.current.forEach((card) => {
      if (!card) return

      const onMouseEnter = () => {
        gsap.to(card, {
          y: -8,
          boxShadow: '0 20px 40px rgba(0, 102, 255, 0.15)',
          duration: 0.3,
        })
      }

      const onMouseLeave = () => {
        gsap.to(card, {
          y: 0,
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
          duration: 0.3,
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
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-neutral-text mb-4'>
            What Our Clients Say
          </h2>
          <p className='text-lg text-neutral-light'>
            Real feedback from real clients who've transformed their business with us
          </p>
        </div>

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
              className='p-8 bg-white rounded-xl border border-neutral-200 shadow-card hover:shadow-card-hover transition-all'
            >
              <div className='flex items-center gap-4 mb-6'>
                <div className='text-4xl'>{testimonial.image}</div>
                <div>
                  <h4 className='font-bold text-neutral-text'>{testimonial.name}</h4>
                  <p className='text-sm text-neutral-light'>{testimonial.company}</p>
                </div>
              </div>

              <div className='flex gap-1 mb-4'>
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className='text-accent-500'>★</span>
                ))}
              </div>

              <p className='text-neutral-light leading-relaxed italic'>
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
