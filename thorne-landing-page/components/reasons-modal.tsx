'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, TrendingUp, Clock, Target, Users, Award, Zap } from 'lucide-react'

interface ReasonsModalProps {
  isOpen: boolean
  onClose: () => void
}

export function ReasonsModal({ isOpen, onClose }: ReasonsModalProps) {
  const reasons = [
    {
      icon: TrendingUp,
      title: 'Proven Results',
      description: 'Our clients see an average 15% body composition improvement and 40% strength gains within 90 days.',
    },
    {
      icon: Clock,
      title: 'Time-Efficient Workouts',
      description: 'Scientifically designed 30-45 minute sessions that fit into even the busiest executive schedule.',
    },
    {
      icon: Target,
      title: 'Personalized Approach',
      description: 'Every program is customized to your specific goals, fitness level, injuries, and lifestyle constraints.',
    },
    {
      icon: Users,
      title: 'Accountability & Support',
      description: 'Weekly progress tracking, check-ins, and direct access to Marcus ensure you stay on track.',
    },
    {
      icon: Award,
      title: 'Expert Credentials',
      description: 'Learn from an ex-professional athlete with 15+ years of experience training elite executives.',
    },
    {
      icon: Zap,
      title: 'Sustainable Lifestyle',
      description: 'Build habits that last beyond the program with sustainable nutrition and training practices.',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 20, stiffness: 300 }}
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-3xl bg-card border border-border rounded-lg shadow-xl z-50 overflow-y-auto max-h-[90vh]"
          >
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Why Join Marcus Thorne?</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-lg transition"
                >
                  <X className="w-6 h-6 text-foreground" />
                </motion.button>
              </div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={containerVariants}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
              >
                {reasons.map((reason, index) => {
                  const Icon = reason.icon
                  return (
                    <motion.div
                      key={index}
                      variants={itemVariants}
                      className="bg-secondary/50 border border-border rounded-lg p-6 hover:border-primary/50 transition"
                    >
                      <div className="flex items-start gap-4">
                        <div className="p-3 bg-primary/20 rounded-lg flex-shrink-0">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-foreground mb-2">{reason.title}</h3>
                          <p className="text-muted-foreground text-sm">{reason.description}</p>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-8 p-6 bg-primary/10 border border-primary/30 rounded-lg"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2">Ready to transform?</h3>
                <p className="text-muted-foreground mb-4">
                  Join hundreds of executives who have already achieved their fitness goals with Marcus Thorne&apos;s personalized coaching.
                </p>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="bg-primary text-primary-foreground font-bold py-3 px-6 rounded-lg hover:bg-opacity-90 transition"
                >
                  Start Your Journey Today
                </motion.button>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
