'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Check } from 'lucide-react'

interface JoinProgramModalProps {
  isOpen: boolean
  onClose: () => void
}

export function JoinProgramModal({ isOpen, onClose }: JoinProgramModalProps) {
  const features = [
    'Personalized fitness program designed for your schedule',
    'Weekly check-ins and progress tracking',
    'Nutrition guidance and meal planning',
    'Wearable device integration and optimization',
    'Travel-ready workouts for executives on the go',
    'Direct access to Marcus Thorne for guidance',
  ]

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
            className="fixed inset-4 md:inset-auto md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-card border border-border rounded-lg shadow-xl z-50 overflow-y-auto max-h-[90vh]"
          >
            <div className="p-6 md:p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Join The Program</h2>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={onClose}
                  className="p-2 hover:bg-secondary rounded-lg transition"
                >
                  <X className="w-6 h-6 text-foreground" />
                </motion.button>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-2">90-Day Executive Transformation</h3>
                  <p className="text-muted-foreground">
                    A comprehensive fitness program designed specifically for busy executives and high-performing professionals.
                  </p>
                </div>

                <div>
                  <h4 className="text-lg font-semibold text-foreground mb-4">What&apos;s Included:</h4>
                  <div className="space-y-3">
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3"
                      >
                        <div className="p-1 bg-primary/20 rounded-full mt-1 flex-shrink-0">
                          <Check className="w-4 h-4 text-primary" />
                        </div>
                        <p className="text-foreground">{feature}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                  <p className="text-sm text-muted-foreground mb-2">Special Limited-Time Offer</p>
                  <p className="text-2xl font-bold text-primary">$3,997</p>
                  <p className="text-sm text-muted-foreground mt-1">30-day money-back guarantee</p>
                </div>

                <div className="space-y-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="w-full bg-primary text-primary-foreground font-bold py-4 rounded-lg hover:bg-opacity-90 transition"
                  >
                    Complete Registration
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onClose}
                    className="w-full bg-secondary text-foreground font-semibold py-4 rounded-lg hover:bg-secondary/80 transition"
                  >
                    Schedule Consultation Call
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
