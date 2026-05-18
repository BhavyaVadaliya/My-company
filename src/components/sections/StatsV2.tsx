'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { number: 150, label: 'Projects Completed', suffix: '+' },
  { number: 200, label: 'Happy Clients', suffix: '+' },
  { number: 50, label: 'Team Members', suffix: '+' },
  { number: 99.9, label: 'Uptime Guarantee', suffix: '%' },
]

export const StatsV2 = () => {
  const sectionRef = useRef<HTMLDivElement>(null)
  const counterRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    counterRefs.current.forEach((ref, index) => {
      if (!ref) return

      const stat = stats[index]
      const counter = { value: 0 }

      gsap.to(counter, {
        value: stat.number,
        duration: 2.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        onUpdate() {
          const value = stat.number % 1 === 0 ? Math.floor(counter.value) : counter.value.toFixed(1)
          ref.textContent = value + stat.suffix
        },
      })
    })
  }, [])

  return (
    <section ref={sectionRef} className='py-24 bg-brand-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-8'>
          {stats.map((stat, index) => (
            <div key={index} className='text-center'>
              <div
                ref={(el) => {
                  counterRefs.current[index] = el
                }}
                className='text-4xl md:text-5xl font-bold text-brand-500 mb-2'
              >
                0{stat.suffix}
              </div>
              <p className='text-neutral-light text-lg'>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
