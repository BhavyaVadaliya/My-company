'use client'

import { useEffect } from 'react'
import { initLenis } from '@/lib/lenis'
import { PremiumHero } from '@/components/sections/PremiumHero'
import { VideoLikeServices } from '@/components/sections/VideoLikeServices'
import { AnimatedStats } from '@/components/sections/AnimatedStats'
import { PremiumPortfolio } from '@/components/sections/PremiumPortfolio'
import { ProcessTimeline } from '@/components/sections/ProcessTimeline'
import { ScrollTestimonials } from '@/components/sections/ScrollTestimonials'

export default function Home() {
  useEffect(() => {
    initLenis()
  }, [])

  return (
    <main className='w-full overflow-hidden bg-white'>
      <PremiumHero />
      <VideoLikeServices />
      <AnimatedStats />
      <PremiumPortfolio />
      <ProcessTimeline />
      <ScrollTestimonials />
    </main>
  )
}
