'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function VietnameseAnimations() {
  const [birds, setBirds] = useState<{ id: number; delay: number; duration: number; yOffset: number }[]>([])

  useEffect(() => {
    // Generate random birds
    const birdArray = Array.from({ length: 3 }, (_, i) => ({
      id: i,
      delay: i * 8,
      duration: 15 + Math.random() * 5,
      yOffset: Math.random() * 200 - 100
    }))
    setBirds(birdArray)
  }, [])

  return (
    <>
      {/* Flying Birds (Chim Cổ Truyền) */}
      {birds.map((bird) => (
        <motion.div
          key={bird.id}
          className="fixed pointer-events-none z-40"
          initial={{ x: '-10%', y: `${20 + bird.yOffset}%`, opacity: 0 }}
          animate={{
            x: '110%',
            y: [`${20 + bird.yOffset}%`, `${15 + bird.yOffset}%`, `${20 + bird.yOffset}%`],
            opacity: [0, 0.6, 0.6, 0]
          }}
          transition={{
            duration: bird.duration,
            delay: bird.delay,
            repeat: Infinity,
            ease: 'linear',
            y: {
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }
          }}
        >
          <svg width="60" height="40" viewBox="0 0 60 40" fill="none" className="text-emerald-600/40">
            {/* Traditional Vietnamese Bird Silhouette */}
            <motion.path
              d="M10 20 Q15 15, 20 20 Q25 25, 30 20 Q35 15, 40 20 L35 25 Q30 22, 25 25 Q20 28, 15 25 Z"
              fill="currentColor"
              animate={{
                d: [
                  "M10 20 Q15 15, 20 20 Q25 25, 30 20 Q35 15, 40 20 L35 25 Q30 22, 25 25 Q20 28, 15 25 Z",
                  "M10 20 Q15 18, 20 20 Q25 22, 30 20 Q35 18, 40 20 L35 23 Q30 21, 25 23 Q20 25, 15 23 Z",
                  "M10 20 Q15 15, 20 20 Q25 25, 30 20 Q35 15, 40 20 L35 25 Q30 22, 25 25 Q20 28, 15 25 Z"
                ]
              }}
              transition={{
                duration: 0.5,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </svg>
        </motion.div>
      ))}

      {/* Waving Vietnamese Flag - Only on initial load */}
      <motion.div
        className="fixed top-24 right-8 pointer-events-none z-40 hidden lg:block"
        initial={{ opacity: 0, scale: 0, x: 100 }}
        animate={{ 
          opacity: [0, 1, 1, 0],
          scale: [0, 1.2, 1, 0.8],
          x: [100, 0, 0, 100]
        }}
        transition={{ 
          duration: 4,
          times: [0, 0.3, 0.7, 1],
          ease: "easeInOut"
        }}
      >
        <motion.div
          className="relative"
          animate={{
            rotate: [-2, 2, -2]
          }}
          transition={{
            duration: 1.5,
            repeat: 3,
            ease: 'easeInOut'
          }}
        >
          {/* Flag Pole */}
          <div className="absolute -left-1 top-0 w-1 h-32 bg-gradient-to-b from-amber-700 to-amber-900 rounded-full" />
          
          {/* Vietnamese Flag */}
          <motion.svg
            width="80"
            height="60"
            viewBox="0 0 80 60"
            className="drop-shadow-lg"
            style={{ originX: 0, originY: 0 }}
          >
            {/* Red Background with Wave Effect */}
            <motion.path
              d="M0 0 Q20 2, 40 0 T80 0 L80 60 Q60 58, 40 60 T0 60 Z"
              fill="#DA251D"
              animate={{
                d: [
                  "M0 0 Q20 2, 40 0 T80 0 L80 60 Q60 58, 40 60 T0 60 Z",
                  "M0 0 Q20 -2, 40 0 T80 0 L80 60 Q60 62, 40 60 T0 60 Z",
                  "M0 0 Q20 2, 40 0 T80 0 L80 60 Q60 58, 40 60 T0 60 Z"
                ]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
            
            {/* Yellow Star */}
            <motion.path
              d="M40 15 L43 25 L53 25 L45 31 L48 41 L40 35 L32 41 L35 31 L27 25 L37 25 Z"
              fill="#FFFF00"
              animate={{
                scale: [1, 1.05, 1],
                rotate: [0, 5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
              style={{ originX: '40px', originY: '28px' }}
            />
          </motion.svg>
        </motion.div>
      </motion.div>

      {/* Floating Lotus Flowers */}
      <FloatingLotus delay={0} left="10%" />
      <FloatingLotus delay={2} left="85%" />
      <FloatingLotus delay={4} left="50%" />

      {/* Traditional Vietnamese Patterns */}
      <motion.div
        className="fixed bottom-0 left-0 right-0 pointer-events-none z-30 opacity-5"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 0.05 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <svg width="100%" height="100" viewBox="0 0 1200 100" preserveAspectRatio="none">
          <pattern id="vietnamese-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <circle cx="25" cy="25" r="3" fill="currentColor" className="text-emerald-600" />
            <circle cx="75" cy="25" r="3" fill="currentColor" className="text-emerald-600" />
            <circle cx="25" cy="75" r="3" fill="currentColor" className="text-emerald-600" />
            <circle cx="75" cy="75" r="3" fill="currentColor" className="text-emerald-600" />
            <path d="M50 25 L50 75 M25 50 L75 50" stroke="currentColor" strokeWidth="1" className="text-emerald-600" />
          </pattern>
          <rect width="1200" height="100" fill="url(#vietnamese-pattern)" />
        </svg>
      </motion.div>
    </>
  )
}

function FloatingLotus({ delay, left }: { delay: number; left: string }) {
  return (
    <motion.div
      className="fixed bottom-20 pointer-events-none z-30"
      style={{ left }}
      initial={{ y: 100, opacity: 0, rotate: 0 }}
      animate={{
        y: [100, -20, 100],
        opacity: [0, 0.3, 0],
        rotate: [0, 180, 360]
      }}
      transition={{
        duration: 20,
        delay,
        repeat: Infinity,
        ease: 'linear'
      }}
    >
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
        {/* Lotus Flower */}
        <motion.g
          animate={{
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        >
          {/* Petals */}
          <ellipse cx="20" cy="25" rx="8" ry="12" fill="#FFC0CB" opacity="0.6" transform="rotate(-30 20 25)" />
          <ellipse cx="20" cy="25" rx="8" ry="12" fill="#FFC0CB" opacity="0.6" transform="rotate(0 20 25)" />
          <ellipse cx="20" cy="25" rx="8" ry="12" fill="#FFC0CB" opacity="0.6" transform="rotate(30 20 25)" />
          <ellipse cx="20" cy="25" rx="8" ry="12" fill="#FFB6C1" opacity="0.8" transform="rotate(60 20 25)" />
          <ellipse cx="20" cy="25" rx="8" ry="12" fill="#FFB6C1" opacity="0.8" transform="rotate(-60 20 25)" />
          {/* Center */}
          <circle cx="20" cy="25" r="4" fill="#FFD700" opacity="0.8" />
        </motion.g>
      </svg>
    </motion.div>
  )
}
