'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function SocialProof() {
  const companies = ['Google', 'Goldman Sachs', 'McKinsey', 'Tesla']

  const testimonials = [
    {
      name: 'James Richardson',
      title: 'CEO, Tech Startup',
      result: '+15 lbs muscle, -8% body fat in 12 weeks',
      quote: 'Marcus didn\'t just create a workout plan. He engineered a system that fits my schedule.',
    },
    {
      name: 'Sarah Chen',
      title: 'Managing Partner',
      result: 'Energy levels up 40%, running marathons again',
      quote: 'Best investment in myself besides my education. Results speak.',
    },
    {
      name: 'David Morrison',
      title: 'Executive VP',
      result: 'Consistent results during business travel',
      quote: 'The travel protocol changed everything. No more excuses.',
    },
  ]

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        {/* Trust Bar */}
        <motion.div
          className="mb-24"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-center text-muted-foreground mb-8">Trusted by leaders at</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {companies.map((company, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="font-bold text-lg text-muted-foreground"
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <div>
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">Results</p>
            <h2 className="text-4xl sm:text-5xl font-bold">Executives Who've Transformed</h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 bg-card rounded-lg border border-border"
              >
                <div className="mb-4">
                  <span className="text-primary font-bold text-sm">{testimonial.result}</span>
                </div>
                <p className="text-foreground mb-4 italic">"{testimonial.quote}"</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
