'use client'

import { motion } from 'framer-motion'
import { AnimatedBackground } from './animated-background'

export function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  }

  return (
    <section className="relative min-h-screen pt-32 pb-16 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden">
      <AnimatedBackground />
      
      {/* Centered radial glow effect */}
      <motion.div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(204, 255, 0, 0.3) 0%, rgba(204, 255, 0, 0) 70%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      
      <motion.div
        className="max-w-4xl mx-auto w-full relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="text-center">
          {/* Badge */}
          <motion.div
            variants={itemVariants}
            className="inline-block mb-6"
          >
            <span className="inline-block px-4 py-2 bg-primary/10 border border-primary/30 rounded-full text-primary font-semibold text-xs tracking-widest uppercase">
              Limited Spots Available
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
          >
            Build the{' '}
            <span className="text-primary">Executive Athlete.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-10"
          >
            A 12-week blueprint for leaders to reclaim peak physical form without the 10-hour gym week.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-10 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:opacity-90 transition mb-12"
          >
            Start Your Transformation
          </motion.button>

          {/* Key Stats Row */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-3 gap-8 sm:gap-12 max-w-2xl mx-auto mb-12"
          >
            <div className="flex flex-col items-center">
              <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">150+</p>
              <p className="text-sm text-muted-foreground">Executives Transformed</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">4hrs</p>
              <p className="text-sm text-muted-foreground">Per Week Required</p>
            </div>
            <div className="flex flex-col items-center">
              <p className="text-3xl sm:text-4xl font-bold text-primary mb-2">12</p>
              <p className="text-sm text-muted-foreground">Week Program</p>
            </div>
          </motion.div>

          {/* Logo Trust Bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-4 pt-8 border-t border-secondary"
          >
            <p className="text-xs text-muted-foreground uppercase tracking-widest">
              Trusted by leaders featured in
            </p>
            <div className="flex gap-8 sm:gap-12 items-center justify-center flex-wrap">
              <svg className="h-6 w-auto opacity-50" viewBox="0 0 100 40" fill="none">
                <text x="10" y="25" fontSize="16" fontWeight="bold" fill="currentColor">Google</text>
              </svg>
              <svg className="h-6 w-auto opacity-50" viewBox="0 0 100 40" fill="none">
                <text x="5" y="25" fontSize="16" fontWeight="bold" fill="currentColor">Goldman</text>
              </svg>
              <svg className="h-6 w-auto opacity-50" viewBox="0 0 100 40" fill="none">
                <text x="10" y="25" fontSize="16" fontWeight="bold" fill="currentColor">McKinsey</text>
              </svg>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}
