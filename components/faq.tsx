'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs = [
    {
      question: 'How do I find time with a demanding schedule?',
      answer: 'The precision programming approach means 45-minute sessions, 3-4x per week. No long hours in the gym. We optimize every minute. Many executives do morning sessions before work or leverage travel time.',
    },
    {
      question: 'What about business travel and changing hotels?',
      answer: 'Travel Protocol is built into your program. Zero-equipment workouts for hotel rooms, bodyweight mastery, and adaptable programming. You won\'t miss a single session.',
    },
    {
      question: 'How is this different from apps or general trainers?',
      answer: 'We go beyond generic programming. It\'s executive-specific—understanding your actual schedule, travel patterns, stress levels, and recovery needs. Real coaching, not algorithms.',
    },
    {
      question: 'What\'s the refund policy?',
      answer: '30-day money-back guarantee. If you don\'t see measurable results within 30 days, we\'ll refund 100% of your investment. No questions asked. We\'re that confident.',
    },
  ]

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Questions Answered</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Common Objections, Cleared Up</h2>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="bg-card rounded-lg border border-border overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary transition"
              >
                <span className="font-bold text-left text-lg">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 py-4 bg-secondary/50 border-t border-border text-muted-foreground">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
