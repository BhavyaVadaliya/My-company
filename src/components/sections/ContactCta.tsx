'use client'

import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

export const ContactCtaSection = () => {
  const contentRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLParagraphElement>(null)
  const buttonsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.from(titleRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    gsap.from(textRef.current, {
      opacity: 0,
      y: 40,
      duration: 0.8,
      delay: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 80%',
        once: true,
      },
    })

    if (buttonsRef.current) {
      gsap.from(buttonsRef.current.querySelectorAll('a'), {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.1,
        delay: 0.4,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }
  }, [])

  return (
    <section className='py-32 bg-gradient-to-br from-brand-500 to-brand-600 text-white'>
      <div ref={contentRef} className='max-w-4xl mx-auto px-4 text-center'>
        <h2
          ref={titleRef}
          className='text-4xl md:text-5xl font-display font-bold mb-6'
        >
          Ready to Transform Your Business?
        </h2>

        <p
          ref={textRef}
          className='text-xl mb-12 opacity-90 max-w-2xl mx-auto'
        >
          Let's create something amazing together. Start your project today with our expert team.
        </p>

        <div ref={buttonsRef} className='flex flex-col sm:flex-row gap-4 justify-center'>
          <Link
            href='/contact'
            className='px-8 py-4 bg-white text-brand-500 font-semibold rounded-lg hover:bg-brand-50 transition-colors'
          >
            Get Started Today
          </Link>
          <Link
            href='/services'
            className='px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors'
          >
            View Our Services
          </Link>
        </div>
      </div>
    </section>
  )
}
