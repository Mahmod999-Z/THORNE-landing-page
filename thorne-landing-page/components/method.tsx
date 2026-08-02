'use client'

import { motion } from 'framer-motion'
import { Zap, Watch, Plane } from 'lucide-react'

export function Method() {
  const methods = [
    {
      icon: Zap,
      title: 'Precision Programming',
      description: 'Customized workout protocols engineered for maximum efficiency and results in minimal time.',
    },
    {
      icon: Watch,
      title: 'Wearable Integration',
      description: 'Real-time data tracking. Every metric matters when optimizing performance at the executive level.',
    },
    {
      icon: Plane,
      title: 'Travel Protocol',
      description: 'Adapt anywhere. Results don\'t stop when you\'re traveling. Hotel room workouts engineered for consistency.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section id="method" className="py-24 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="text-primary font-semibold text-sm tracking-widest uppercase mb-2">The Approach</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Three Pillars of Performance</h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {methods.map((method, index) => {
            const Icon = method.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-8 bg-card rounded-lg border border-border hover:border-primary transition group"
              >
                <div className="mb-4 inline-block p-3 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition">
                  <Icon className="w-6 h-6 text-primary group-hover:text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{method.title}</h3>
                <p className="text-muted-foreground">{method.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
