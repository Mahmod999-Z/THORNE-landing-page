'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, Clock } from 'lucide-react'

interface ContactCTAProps {
  onJoinClick?: () => void
}

export function ContactCTA({ onJoinClick }: ContactCTAProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'contact@marcusthorne.com',
      href: 'mailto:contact@marcusthorne.com',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
    },
    {
      icon: Clock,
      label: 'Response Time',
      value: '24 Hours',
      href: undefined,
    },
  ]

  return (
    <section className="py-16 md:py-24 px-4 md:px-6 bg-secondary/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="space-y-12"
        >
          <motion.div variants={itemVariants} className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Prefer Direct Contact?
            </h2>
            <p className="text-lg text-muted-foreground">
              Reach out directly through any of these channels
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {contactMethods.map((method) => {
              const Icon = method.icon
              return (
                <motion.a
                  key={method.label}
                  href={method.href}
                  whileHover={method.href ? { scale: 1.05 } : {}}
                  className={`p-6 rounded-lg border border-border bg-card ${
                    method.href ? 'hover:border-primary transition cursor-pointer' : ''
                  }`}
                >
                  <div className="flex flex-col items-center text-center space-y-4">
                    <div className="p-3 bg-primary/10 rounded-full">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">{method.label}</p>
                      <p className="text-lg font-semibold text-foreground mt-1">{method.value}</p>
                    </div>
                  </div>
                </motion.a>
              )
            })}
          </motion.div>

          <motion.div variants={itemVariants} className="bg-primary/10 border border-primary/30 rounded-lg p-8 text-center space-y-4">
            <p className="text-foreground text-lg">
              <span className="font-semibold">Ready to get started?</span> Fill out the form above to schedule your free consultation call.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onJoinClick}
              className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-lg hover:bg-opacity-90 transition inline-block"
            >
              Join Program Today
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
