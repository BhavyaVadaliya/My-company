'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import { useStaggerReveal } from '@/lib/gsap-animations'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1600508513258-00d9841f3b39?q=80&w=1000&auto=format&fit=crop',
    result: '35% Sales Increase',
  },
  {
    id: 2,
    title: 'SaaS Dashboard',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    result: '50% Faster',
  },
  {
    id: 3,
    title: 'Corporate Website',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    result: '200% Traffic Growth',
  },
  {
    id: 4,
    title: 'Mobile App',
    category: 'Mobile',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1000&auto=format&fit=crop',
    result: '100k+ Downloads',
  },
]

export const PremiumPortfolio = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  // Stagger reveal
  useStaggerReveal(containerRef, '.portfolio-card', 0.15, 'top 60%')

  // Image reveal and hover effects in a single useEffect
  useEffect(() => {
    const cleanups: (() => void)[] = []

    // 1. Image clip-path reveal
    imageRefs.current.forEach((imageEl) => {
      if (!imageEl) return

      gsap.from(imageEl, {
        clipPath: 'inset(100% 0 0 0)',
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: imageEl,
          start: 'top 80%',
          once: true,
        },
      })
    })

    // 2. Card hover listener setup
    cardRefs.current.forEach((cardEl) => {
      if (!cardEl) return

      const onMouseEnter = () => {
        gsap.to(cardEl, {
          y: -10,
          boxShadow: '0 20px 60px rgba(14, 165, 233, 0.15)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      const onMouseLeave = () => {
        gsap.to(cardEl, {
          y: 0,
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
          duration: 0.3,
          ease: 'power2.out',
        })
      }

      cardEl.addEventListener('mouseenter', onMouseEnter)
      cardEl.addEventListener('mouseleave', onMouseLeave)

      cleanups.push(() => {
        cardEl.removeEventListener('mouseenter', onMouseEnter)
        cardEl.removeEventListener('mouseleave', onMouseLeave)
      })
    })

    return () => {
      cleanups.forEach((cleanup) => cleanup())
    }
  }, [])

  return (
    <section className='relative py-32 bg-white overflow-hidden'>
      {/* Background decoration */}
      <div className='absolute bottom-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl translate-y-1/2' />

      <div className='max-w-7xl mx-auto px-4 relative z-10'>
        {/* Section header */}
        <div className='text-center mb-20'>
          <h2 className='text-5xl md:text-6xl font-display font-bold text-dark-900 mb-6'>
            Featured Projects
          </h2>
          <p className='text-xl text-dark-800/60 max-w-2xl mx-auto'>
            Real results from real clients
          </p>
        </div>

        {/* Projects grid */}
        <div ref={containerRef} className='grid md:grid-cols-2 gap-8'>
          {projects.map((project, index) => (
            <div
              key={project.id}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className='portfolio-card group relative rounded-2xl overflow-hidden shadow-md hover:shadow-card-hover transition-all duration-300'
            >
              {/* Image */}
              <div
                ref={(el) => {
                  imageRefs.current[index] = el
                }}
                className='relative h-80 overflow-hidden bg-light-100'
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-w-7xl) 100vw, 50vw"
                  className='object-cover group-hover:scale-110 transition-transform duration-700'
                />
              </div>

              {/* Overlay content */}
              <div className='absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8'>
                <p className='text-primary-300 text-sm font-semibold mb-2'>
                  {project.category}
                </p>
                <h3 className='text-3xl font-bold text-white mb-2'>
                  {project.title}
                </h3>
                <p className='text-white/80'>{project.result}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
