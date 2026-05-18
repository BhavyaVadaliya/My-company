'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { number: 150, label: 'Projects Completed', icon: '🎯' },
  { number: 200, label: 'Happy Clients', icon: '😊' },
  { number: 50, label: 'Team Members', icon: '👥' },
  { number: 15, label: 'Years Experience', icon: '⏱️' },
]

export const AnimatedStats = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    counterRefs.current.forEach((ref, index) => {
      if (!ref) return

      const stat = stats[index]
      const counter = { value: 0 }

      gsap.to(counter, {
        value: stat.number,
        duration: 2.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          once: true,
        },
        onUpdate() {
          if (ref) {
            ref.textContent = Math.floor(counter.value).toLocaleString()
          }
        },
      })
    })
  }, [])

  return (
    <section ref={containerRef} className='relative py-32 bg-gradient-to-r from-primary-500 to-accent-500 text-white overflow-hidden'>
      {/* Animated background elements */}
      <div className='absolute inset-0 opacity-10'>
        <div className='absolute top-20 left-20 w-80 h-80 bg-white rounded-full mix-blend-overlay animate-float-slow' />
        <div className='absolute bottom-20 right-20 w-80 h-80 bg-white rounded-full mix-blend-overlay animate-float-slow' style={{ animationDelay: '2s' }} />
      </div>

      <div className='max-w-7xl mx-auto px-4 relative z-10'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-12'>
          {stats.map((stat, index) => (
            <div key={index} className='text-center'>
              <div className='text-6xl mb-4'>{stat.icon}</div>
              <div
                ref={(el) => {
                  counterRefs.current[index] = el
                }}
                className='text-5xl md:text-6xl font-display font-bold mb-2'
              >
                0
              </div>
              <p className='text-lg opacity-90'>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
