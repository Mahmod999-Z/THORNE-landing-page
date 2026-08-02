'use client'

import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Method } from '@/components/method'
import { About } from '@/components/about'
import { SocialProof } from '@/components/social-proof'
import { Pricing } from '@/components/pricing'
import { FAQ } from '@/components/faq'
import { CTA } from '@/components/cta'
import { MobileCtaBar } from '@/components/mobile-cta'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <main className="bg-background text-foreground">
      <Header />
      <Hero />
      <Method />
      <About />
      <SocialProof />
      <Pricing />
      <FAQ />
      <CTA />
      <MobileCtaBar />
      <Footer />
    </main>
  )
}
