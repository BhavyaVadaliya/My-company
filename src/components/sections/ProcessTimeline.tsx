'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { number: '01', title: 'Discovery', description: 'Understand your goals', icon: '🔍' },
  { number: '02', title: 'Design', description: 'Create beautiful designs', icon: '🎨' },
  { number: '03', title: 'Development', description: 'Build with precision', icon: '⚙️' },
  { number: '04', title: 'Testing', description: 'Ensure quality', icon: '✅' },
  { number: '05', title: 'Launch', description: 'Go live', icon: '🚀' },
]

export const ProcessTimeline = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const stepsRef = useRef<(HTMLDivElement | null)[]>([])
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate steps with stagger
    gsap.from(stepsRef.current, {
      opacity: 0,
      y: 80,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 60%',
        once: true,
      },
    })

    // Animate connecting line
    if (lineRef.current) {
      gsap.to(lineRef.current, {
        width: '100%',
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 60%',
          once: true,
        },
      })
    }
  }, [])

  return (
    <section className='relative py-32 bg-light-50 overflow-hidden'>
      <div className='max-w-7xl mx-auto px-4'>
        {/* Header */}
        <div className='text-center mb-20'>
          <h2 className='text-5xl md:text-6xl font-display font-bold text-dark-900 mb-6'>
            Our Process
          </h2>
          <p className='text-xl text-dark-800/60'>
            How we bring your vision to life
          </p>
        </div>

        {/* Timeline */}
        <div ref={containerRef} className='relative'>
          {/* Connecting line */}
          <div className='hidden lg:block absolute top-16 left-0 right-0 h-1 bg-light-200'>
            <div
              ref={lineRef}
              className='h-full bg-gradient-to-r from-primary-500 to-accent-500'
              style={{ width: '0%' }}
            />
          </div>

          {/* Steps */}
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative z-10'>
            {steps.map((step, index) => (
              <div
                key={index}
                ref={(el) => {
                  stepsRef.current[index] = el
                }}
                className='text-center'
              >
                {/* Circle badge */}
                <div className='relative mb-8 flex justify-center'>
                  <div className='relative z-10 w-24 h-24 bg-white rounded-full border-4 border-primary-500 flex items-center justify-center shadow-lg'>
                    <div className='text-center'>
                      <div className='text-3xl mb-1'>{step.icon}</div>
                      <div className='text-2xl font-display font-bold text-primary-500'>
                        {step.number}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <h3 className='text-2xl font-bold text-dark-900 mb-2'>
                  {step.title}
                </h3>
                <p className='text-dark-800/60'>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
