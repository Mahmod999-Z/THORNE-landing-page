'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function About() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative aspect-square bg-secondary rounded-lg overflow-hidden">
              <Image
                src="/marcus-portrait.png"
                alt="Marcus Thorne, ex-pro athlete coach"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Meet the Coach</p>
            <h2 className="text-4xl font-bold mb-6">Marcus Thorne</h2>

            <div className="space-y-4 text-muted-foreground mb-8">
              <p>
                Ex-professional athlete with 12+ years coaching high-performing executives. Featured in Men's Health. My approach isn't about motivation—it's about engineering results through data-driven precision.
              </p>
              <p>
                I've helped CEOs, founders, and executives at Goldman Sachs, McKinsey, and Fortune 500 companies reclaim their health without sacrificing their ambitions.
              </p>
              <p>
                The 30-day guarantee isn't a safety net—it's proof that the method works. You'll see measurable results or your money back.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Former Pro Athlete</span>
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">12+ Years Experience</span>
              <span className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">Published Author</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
