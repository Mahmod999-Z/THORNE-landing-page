'use client'

import { motion } from 'framer-motion'

export function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-background">
      {/* Base gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background" />
      
      {/* Animated gradient orbs - Primary */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(204, 255, 0, 0.2) 0%, rgba(204, 255, 0, 0) 70%)',
        }}
        animate={{
          x: [0, 150, -100, 0],
          y: [0, -120, 80, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Animated gradient orbs - Secondary */}
      <motion.div
        className="absolute top-1/2 -right-60 w-96 h-96 rounded-full mix-blend-screen filter blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(204, 255, 0, 0.15) 0%, rgba(204, 255, 0, 0) 70%)',
        }}
        animate={{
          x: [-150, 80, 120, -150],
          y: [60, -100, 40, 60],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Animated gradient orbs - Tertiary */}
      <motion.div
        className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full mix-blend-screen filter blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(204, 255, 0, 0.12) 0%, rgba(204, 255, 0, 0) 70%)',
        }}
        animate={{
          x: [80, -120, 100, 80],
          y: [0, 100, -60, 0],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'linear',
        }}
      />

      {/* Animated mesh grid overlay */}
      <motion.svg
        className="absolute inset-0 w-full h-full opacity-20"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1200 800"
        animate={{
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <defs>
          <linearGradient id="meshGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#CCFF00" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#CCFF00" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#CCFF00" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Vertical lines */}
        {[0, 200, 400, 600, 800, 1000, 1200].map((x) => (
          <motion.line
            key={`v-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="800"
            stroke="url(#meshGradient)"
            strokeWidth="1"
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: x / 200 * 0.3,
            }}
          />
        ))}
        
        {/* Horizontal lines */}
        {[0, 200, 400, 600, 800].map((y) => (
          <motion.line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="1200"
            y2={y}
            stroke="url(#meshGradient)"
            strokeWidth="1"
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: y / 200 * 0.3,
            }}
          />
        ))}
      </motion.svg>

      {/* Vignette effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />
    </div>
  )
}
