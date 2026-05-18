import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/dist/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Parallax effect with scroll
 * Elements move at different speeds creating depth
 */
export const useParallax = (speed = 0.5) => {
  const element = useRef(null)

  useEffect(() => {
    if (!element.current) return

    gsap.to(element.current, {
      y: (window.innerHeight * speed) / 2,
      scrollTrigger: {
        trigger: element.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 0.5,
        markers: false,
      },
    })
  }, [speed])

  return element
}

/**
 * Counter animation - numbers count up when scrolled into view
 */
export const useCounterAnimation = (targetNumber: number, duration = 2) => {
  const counterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!counterRef.current) return

    const counter = { value: 0 }

    gsap.to(counter, {
      value: targetNumber,
      duration: duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: counterRef.current,
        start: 'top 80%',
        once: true,
      },
      onUpdate() {
        if (counterRef.current) {
          counterRef.current.textContent = Math.floor(counter.value).toLocaleString()
        }
      },
    })
  }, [targetNumber, duration])

  return counterRef
}

/**
 * Stagger animation - elements appear one by one
 */
export const useStaggerAnimation = (triggerElement: any, selector: string) => {
  useEffect(() => {
    if (!triggerElement?.current) return

    gsap.to(selector, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: triggerElement.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [triggerElement, selector])
}

/**
 * Rotate animation - elements rotate on scroll
 */
export const useRotateOnScroll = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    gsap.to(element.current, {
      rotation: 360,
      scrollTrigger: {
        trigger: element.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
        markers: false,
      },
    })
  }, [element])
}

/**
 * Clip path animation - reveals content gradually
 */
export const useClipPathAnimation = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    gsap.from(element.current, {
      clipPath: 'inset(0 100% 0 0)',
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [element])
}

/**
 * Blur animation - brings content into focus
 */
export const useBlurAnimation = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    gsap.from(element.current, {
      filter: 'blur(20px)',
      opacity: 0,
      duration: 0.8,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [element])
}

/**
 * Line draw animation - SVG line draws itself
 */
export const useLineAnimation = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    const lines = element.current.querySelectorAll('line, path, polyline')
    
    lines.forEach((line: SVGElement) => {
      const length = (line as any).getTotalLength?.()
      if (length) {
        gsap.from(line, {
          strokeDasharray: length,
          strokeDashoffset: length,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: element.current,
            start: 'top 80%',
            once: true,
          },
        })
      }
    })
  }, [element])
}

/**
 * Text reveal animation - text appears character by character or line by line
 */
export const useTextReveal = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    const text = element.current.innerText
    element.current.innerHTML = text
      .split(' ')
      .map((word: string) => `<span class="inline-block">${word}</span>`)
      .join(' ')

    gsap.from(element.current.querySelectorAll('span'), {
      opacity: 0,
      y: 20,
      duration: 0.5,
      stagger: 0.05,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: element.current,
        start: 'top 80%',
        once: true,
      },
    })
  }, [element])
}

/**
 * Pin animation - keeps element in view while scrolling
 */
export const usePinAnimation = (element: any, duration = '100%') => {
  useEffect(() => {
    if (!element?.current) return

    ScrollTrigger.create({
      trigger: element.current,
      pin: true,
      start: 'top center',
      end: `+=${duration}`,
      markers: false,
    })
  }, [element, duration])
}

/**
 * Morphing animation - shape morphs on scroll
 */
export const useMorphAnimation = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    gsap.to(element.current, {
      attr: { d: 'M50,10 Q90,50 50,90 Q10,50 50,10' },
      scrollTrigger: {
        trigger: element.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1,
      },
    })
  }, [element])
}

/**
 * Scroll velocity animation - speed increases with scroll speed
 */
export const useVelocityAnimation = (element: any) => {
  useEffect(() => {
    if (!element?.current) return

    let proxy = { skew: 0, skewSetter(value: number) { this.skew = value }, getSkew() { return this.skew } },
      skewSetter = gsap.quickSetter(element.current, 'skewY', 'deg'),
      clamp = gsap.utils.clamp(-20, 20)

    gsap.set(element.current, { transformOrigin: 'center center', force3D: true })

    ScrollTrigger.create({
      onUpdate: (self) => {
        let skew = clamp(self.getVelocity() / 300)
        if (Math.abs(skew) > Math.abs(proxy.skew)) {
          proxy.skew = skew
          skewSetter(skew)
        }
      },
    })

    gsap.set(element.current, { skewY: 0, force3D: true })
    gsap.to(proxy, {
      skew: 0,
      duration: 0.8,
      ease: 'power3',
      overwrite: 'auto',
    })
  }, [element])
}
