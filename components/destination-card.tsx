'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface DestinationCardProps {
  title: string
  description: string
  imageUrl: string
  index: number
}

export function DestinationCard({ title, description, imageUrl, index }: DestinationCardProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.2 }}
      className="group relative overflow-hidden rounded-2xl h-[500px] cursor-pointer"
    >
      {/* Image */}
      <div className="absolute inset-0">
        <motion.img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
        <motion.h3
          className="mb-3 text-3xl font-light tracking-tight"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="text-base font-light opacity-90 max-w-md"
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
        >
          {description}
        </motion.p>

        {/* Hover Effect Line */}
        <motion.div
          className="mt-6 h-px bg-white/40"
          initial={{ width: 0 }}
          whileHover={{ width: '100%' }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  )
}
