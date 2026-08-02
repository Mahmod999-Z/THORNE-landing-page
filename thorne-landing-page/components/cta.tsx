'use client'

import { motion } from 'framer-motion'

export function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-4xl mx-auto bg-gradient-to-r from-primary/10 to-transparent rounded-lg p-12 border border-primary text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Transform?</h2>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          The 30-day guarantee isn't a promise—it's proof. You either see measurable results or we refund every dollar. No risk. All reward.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition">
            Start Your 90-Day Program
          </button>
          <button className="px-8 py-4 border-2 border-primary text-primary rounded-lg font-bold text-lg hover:bg-primary/10 transition">
            Schedule Free Call
          </button>
        </div>
      </motion.div>
    </section>
  )
}
