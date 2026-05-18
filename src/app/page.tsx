import { HeroV2 } from '@/components/sections/HeroV2'
import { ServicesV2 } from '@/components/sections/ServicesV2'
import { StatsV2 } from '@/components/sections/StatsV2'
import { PortfolioV2 } from '@/components/sections/PortfolioV2'
import { ProcessV2 } from '@/components/sections/ProcessV2'
import { TestimonialsV2 } from '@/components/sections/TestimonialsV2'
import { ContactCtaSection } from '@/components/sections/ContactCta'

export default function Home() {
  return (
    <main>
      <HeroV2 />
      <ServicesV2 />
      <StatsV2 />
      <PortfolioV2 />
      <ProcessV2 />
      <TestimonialsV2 />
      <ContactCtaSection />
    </main>
  )
}
