import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Hero intro animation - Title and subtitle appear in sequence
 */
export const useHeroAnimation = (
  titleRef: React.RefObject<HTMLElement | null>,
  subtitleRef: React.RefObject<HTMLElement | null>,
  buttonsRef: React.RefObject<HTMLElement | null>
) => {
  useEffect(() => {
    const tl = gsap.timeline()

    if (titleRef.current) {
      tl.from(titleRef.current, {
        opacity: 0,
        y: 80,
        duration: 1,
        ease: 'power3.out',
      })
    }

    if (subtitleRef.current) {
      tl.from(
        subtitleRef.current,
        {
          opacity: 0,
          y: 60,
          duration: 0.8,
          ease: 'power3.out',
        },
        '-=0.6'
      )
    }

    if (buttonsRef.current) {
      tl.from(
        buttonsRef.current.children,
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
        },
        '-=0.4'
      )
    }
  }, [titleRef, subtitleRef, buttonsRef])
}

/**
 * Section reveal on scroll - Elements appear as you scroll to them
 */
export const useSectionReveal = (
  containerRef: React.RefObject<HTMLElement | null>,
  selector: string = '.reveal-item',
  stagger = 0.15
) => {
  useEffect(() => {
    if (!containerRef.current) return

    const targets = containerRef.current.querySelectorAll(selector)
    if (targets.length === 0) return

    gsap.from(targets, {
      opacity: 0,
      y: 80,
      duration: 0.8,
      stagger: stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 70%',
        end: 'top 30%',
        toggleActions: 'play none none reverse',
        markers: false,
      },
    })
  }, [containerRef, selector, stagger])
}

/**
 * Parallax effect - Background moves slower than foreground
 */
export const useParallax = (ref: React.RefObject<HTMLElement | null>, speed = -0.5) => {
  useEffect(() => {
    if (!ref.current) return

    gsap.to(ref.current, {
      y: () => window.innerHeight * speed,
      ease: 'none',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
    })
  }, [ref, speed])
}

/**
 * Counter animation - Numbers count up from 0
 */
export const useCounter = (ref: React.RefObject<HTMLElement | null>, endValue: number, duration = 2.5) => {
  useEffect(() => {
    if (!ref.current) return

    const counter = { value: 0 }
    const element = ref.current

    gsap.to(counter, {
      value: endValue,
      duration: duration,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        once: true,
      },
      onUpdate() {
        if (element) {
          element.textContent = Math.floor(counter.value).toLocaleString()
        }
      },
    })
  }, [ref, endValue, duration])
}

/**
 * Horizontal scroll animation - Elements scroll horizontally with page scroll
 */
export const useHorizontalScroll = (containerRef: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!containerRef.current) return

    const container = containerRef.current
    const items = container.querySelectorAll('.scroll-item')
    if (items.length === 0) return
    const totalScroll = items.length * 300

    gsap.to(container, {
      x: -totalScroll,
      ease: 'none',
      scrollTrigger: {
        trigger: container,
        start: 'top center',
        end: `+=${totalScroll}`,
        scrub: 1,
        markers: false,
      },
    })
  }, [containerRef])
}

/**
 * Stagger animation - Elements appear one by one with delay
 */
export const useStaggerReveal = (
  containerRef: React.RefObject<HTMLElement | null>,
  itemSelector: string,
  staggerDelay = 0.1,
  triggerStart = 'top 70%'
) => {
  useEffect(() => {
    if (!containerRef.current) return

    const targets = containerRef.current.querySelectorAll(itemSelector)
    if (targets.length === 0) return

    gsap.from(targets, {
      opacity: 0,
      y: 60,
      duration: 0.6,
      stagger: staggerDelay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: containerRef.current,
        start: triggerStart,
        once: true,
      },
    })
  }, [containerRef, itemSelector, staggerDelay, triggerStart])
}

/**
 * Image reveal with clip-path - Image appears from top
 */
export const useImageReveal = (ref: React.RefObject<HTMLElement | null>, duration = 1) => {
  useEffect(() => {
    if (!ref.current) return

    gsap.from(ref.current, {
      clipPath: 'inset(100% 0 0 0)',
      duration: duration,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [ref, duration])
}

/**
 * Blur to focus - Content comes into focus with blur effect
 */
export const useBlurToFocus = (ref: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return

    gsap.from(ref.current, {
      filter: 'blur(20px)',
      opacity: 0.5,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [ref])
}

/**
 * Rotate and scale animation - Element rotates while appearing
 */
export const useRotateScale = (ref: React.RefObject<HTMLElement | null>, duration = 0.8) => {
  useEffect(() => {
    if (!ref.current) return

    gsap.from(ref.current, {
      rotation: -15,
      scale: 0.5,
      opacity: 0,
      duration: duration,
      ease: 'back.out(1.7)',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [ref, duration])
}

/**
 * Text split animation - Each word appears with stagger
 */
export const useTextSplit = (ref: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return

    const text = ref.current.textContent
    const words = text?.split(' ') || []

    ref.current.innerHTML = words
      .map((word: string) => `<span class="inline-block">${word}</span>`)
      .join(' ')

    const spans = ref.current.querySelectorAll('span')

    gsap.from(spans, {
      opacity: 0,
      y: 40,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [ref])
}

/**
 * Progress bar animation - Bar fills on scroll
 */
export const useProgressBar = (ref: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current || !ref.current.parentElement) return

    gsap.to(ref.current, {
      width: '100%',
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: ref.current.parentElement,
        start: 'top 80%',
        once: true,
      },
    })
  }, [ref])
}

/**
 * SVG line draw - Line paths draw themselves
 */
export const useSVGLineDraw = (ref: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return

    const lines = ref.current.querySelectorAll('path, line')

    lines.forEach((line: any) => {
      const length = line.getTotalLength ? line.getTotalLength() : 0
      if (length > 0) {
        gsap.from(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
          duration: 1.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    })
  }, [ref])
}

/**
 * Accordion expand animation
 */
export const useAccordionAnimation = (ref: React.RefObject<HTMLElement | null>, isOpen: boolean) => {
  useEffect(() => {
    if (!ref.current) return

    gsap.to(ref.current, {
      height: isOpen ? 'auto' : 0,
      opacity: isOpen ? 1 : 0,
      duration: 0.5,
      ease: 'power3.inOut',
    })
  }, [ref, isOpen])
}

/**
 * Hover animation - Element responds to hover
 */
export const useHoverAnimation = (ref: React.RefObject<HTMLElement | null>) => {
  useEffect(() => {
    if (!ref.current) return

    const element = ref.current

    const onMouseEnter = () => {
      gsap.to(element, {
        y: -10,
        boxShadow: '0 20px 60px rgba(14, 165, 233, 0.15)',
        duration: 0.3,
        ease: 'power2.out',
      })
    }

    const onMouseLeave = () => {
      gsap.to(element, {
        y: 0,
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.05)',
        duration: 0.3,
        ease: 'power2.out',
      })
    }

    element.addEventListener('mouseenter', onMouseEnter)
    element.addEventListener('mouseleave', onMouseLeave)

    return () => {
      element.removeEventListener('mouseenter', onMouseEnter)
      element.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [ref])
}
