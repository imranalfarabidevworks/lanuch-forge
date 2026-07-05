import { Hero } from '../components/sections/Hero'
import { Stats } from '../components/sections/Stats'
import { Modules } from '../components/sections/Modules'
import { Features } from '../components/sections/Features'
import { HowItWorks } from '../components/sections/HowItWorks'
import { Showcase } from '../components/sections/Showcase'
import { Pricing } from '../components/sections/Pricing'
import { Testimonials } from '../components/sections/Testimonials'
import { FAQ } from '../components/sections/FAQ'
import { CTASection } from '../components/sections/CTASection'
import { Contact } from '../components/sections/Contact'

export function LandingPage() {
  return (
    <main>
      <Hero />
      <Stats />
      <Modules />
      <Features />
      <HowItWorks />
      <Showcase />
      <Pricing />
      <Testimonials />
      <FAQ />
      <CTASection />
      <Contact />
    </main>
  )
}
