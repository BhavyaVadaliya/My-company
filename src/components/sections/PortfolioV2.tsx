'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    id: 1,
    title: 'Aura Fashion E-commerce',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1600508513258-00d9841f3b39?q=80&w=1000&auto=format&fit=crop',
    metrics: '150% Sales Increase',
  },
  {
    id: 2,
    title: 'HealthSync Dashboard',
    category: 'SaaS',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
    metrics: '50% Faster Load Time',
  },
  {
    id: 3,
    title: 'FinEdge Banking App',
    category: 'Web App',
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1000&auto=format&fit=crop',
    metrics: '500k+ Downloads',
  },
]

export const PortfolioV2 = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const imageRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    imageRefs.current.forEach((ref, index) => {
      if (!ref) return

      // Clip path reveal animation
      gsap.from(ref, {
        clipPath: 'inset(100% 0 0 0)',
        duration: 0.8,
        ease: 'power3.out',
        delay: index * 0.15,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    })
  }, [])

  return (
    <section className='py-24 bg-white'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-neutral-text mb-4'>
            Featured Projects
          </h2>
          <p className='text-lg text-neutral-light max-w-2xl mx-auto'>
            See the impact we've created for our clients through premium technology and design
          </p>
        </div>

        <div
          ref={containerRef}
          className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'
        >
          {projects.map((project, index) => (
            <div key={project.id} className='group'>
              <div
                ref={(el) => {
                  imageRefs.current[index] = el
                }}
                className='relative h-80 rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-shadow'
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-w-7xl) 100vw, 33vw"
                  priority={index === 0}
                  className='object-cover group-hover:scale-105 transition-transform duration-500'
                />
                <div className='absolute inset-0 bg-gradient-to-t from-brand-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6'>
                  <div className='text-white'>
                    <p className='text-sm text-brand-200 mb-2'>{project.category}</p>
                    <h3 className='text-xl font-bold mb-2'>{project.title}</h3>
                    <p className='text-sm font-semibold'>{project.metrics}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
