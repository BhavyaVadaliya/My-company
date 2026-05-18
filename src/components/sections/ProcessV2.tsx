'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  { number: '01', title: 'Discovery', description: 'We understand your goals and requirements' },
  { number: '02', title: 'Design', description: 'Create beautiful user-centric designs' },
  { number: '03', title: 'Development', description: 'Build robust applications' },
  { number: '04', title: 'Testing', description: 'Rigorous quality assurance' },
  { number: '05', title: 'Launch', description: 'Deploy with zero downtime' },
]

export const ProcessV2 = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const stepRefs = useRef<(HTMLDivElement | null)[]>([])
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animate steps
    gsap.from(stepRefs.current, {
      opacity: 0,
      y: 40,
      duration: 0.6,
      stagger: 0.12,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    // Animate connecting line
    gsap.from(lineRef.current, {
      scaleX: 0,
      transformOrigin: 'left center',
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [])

  return (
    <section className='py-24 bg-brand-50'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl md:text-5xl font-display font-bold text-neutral-text mb-4'>
            Our Development Process
          </h2>
        </div>

        <div ref={containerRef} className='relative'>
          {/* Timeline line */}
          <div
            ref={lineRef}
            className='hidden lg:block absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 to-accent-500'
          />

          {/* Steps */}
          <div className='grid md:grid-cols-2 lg:grid-cols-5 gap-8'>
            {steps.map((step, index) => (
              <div
                key={index}
                ref={(el) => {
                  stepRefs.current[index] = el
                }}
                className='text-center'
              >
                <div className='relative mb-6 flex justify-center'>
                  <div className='relative z-10 w-20 h-20 bg-white rounded-full flex items-center justify-center font-display font-bold text-2xl text-brand-500 shadow-card border-4 border-brand-50'>
                    {step.number}
                  </div>
                </div>
                <h3 className='text-xl font-bold text-neutral-text mb-2'>
                  {step.title}
                </h3>
                <p className='text-neutral-light'>{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
