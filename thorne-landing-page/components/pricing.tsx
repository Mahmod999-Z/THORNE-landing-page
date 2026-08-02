'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

export function Pricing() {
  const features = [
    'Personalized Training Program',
    'Monthly Check-ins & Adjustments',
    'Wearable Data Integration',
    'Travel Protocol Included',
    'Email Support 24/7',
    '30-Day Money-Back Guarantee',
  ]

  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Premium Package</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Executive 90-Day Program</h2>
        </motion.div>

        <motion.div
          className="bg-card rounded-lg border-2 border-primary p-12 max-w-2xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="mb-8">
            <p className="text-muted-foreground text-lg mb-2">Investment</p>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold">$3,997</span>
              <span className="text-muted-foreground">/90 days</span>
            </div>
          </div>

          <button className="w-full py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition mb-8">
            Start Your Transformation
          </button>

          <div className="border-t border-border pt-8 mb-8">
            <p className="font-bold mb-6">What's Included</p>
            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  className="flex items-center gap-3"
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                >
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-primary/10 rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">30-Day Guarantee</p>
            <p className="font-bold">Results or your money back. No questions.</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
