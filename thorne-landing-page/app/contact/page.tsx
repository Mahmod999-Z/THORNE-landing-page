'use client'

import { useState } from 'react'
import { Header } from '@/components/header'
import { ContactForm } from '@/components/contact-form'
import { ContactCTA } from '@/components/contact-cta'
import { Footer } from '@/components/footer'
import { JoinProgramModal } from '@/components/join-program-modal'
import { ReasonsModal } from '@/components/reasons-modal'

export default function ContactPage() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false)
  const [isReasonsModalOpen, setIsReasonsModalOpen] = useState(false)

  return (
    <main className="bg-background text-foreground">
      <Header />
      <ContactForm onJoinClick={() => setIsJoinModalOpen(true)} onLearnMoreClick={() => setIsReasonsModalOpen(true)} />
      <ContactCTA onJoinClick={() => setIsJoinModalOpen(true)} />
      <Footer />
      
      <JoinProgramModal isOpen={isJoinModalOpen} onClose={() => setIsJoinModalOpen(false)} />
      <ReasonsModal isOpen={isReasonsModalOpen} onClose={() => setIsReasonsModalOpen(false)} />
    </main>
  )
}
