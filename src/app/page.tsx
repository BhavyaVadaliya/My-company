import { Hero } from '@/components/sections/Hero'
import { Services } from '@/components/sections/Services'
import { Portfolio } from '@/components/sections/Portfolio'
import { WhyChooseUs } from '@/components/sections/WhyChooseUs'
import { Process } from '@/components/sections/Process'
import { Technologies } from '@/components/sections/Technologies'
import { Pricing } from '@/components/sections/Pricing'
import { Testimonials } from '@/components/sections/Testimonials'
import { CTA } from '@/components/sections/CTA'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark-950">
      <Hero />
      <Services />
      <Portfolio />
      <WhyChooseUs />
      <Process />
      <Technologies />
      <Pricing />
      <Testimonials />
      <CTA />
    </main>
  )
}
