'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface Experience {
  title: string
  description: string
  imageUrl: string
  highlights: string[]
}

interface ExperienceContentProps {
  experiences: Experience[]
}

export function ExperienceContent({ experiences }: ExperienceContentProps) {
  return (
    <section className="relative py-32 px-4 bg-white">
      <div className="max-w-7xl mx-auto space-y-32">
        {experiences.map((experience, index) => (
          <ExperienceItem key={index} experience={experience} index={index} />
        ))}
      </div>
    </section>
  )
}

function ExperienceItem({ experience, index }: { experience: Experience; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
        isEven ? '' : 'lg:grid-flow-dense'
      }`}
    >
      {/* Image */}
      <motion.div
        className={`relative ${isEven ? '' : 'lg:col-start-2'}`}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-2xl group">
          <img
            src={experience.imageUrl}
            alt={experience.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}
        initial={{ opacity: 0, x: isEven ? 50 : -50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? 50 : -50 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="inline-block px-4 py-2 rounded-lg bg-emerald-100 text-emerald-700 text-sm font-light mb-6">
          Trải Nghiệm {index + 1}
        </div>

        <h3 className="text-3xl md:text-4xl font-light tracking-tight text-zinc-900 mb-6">
          {experience.title}
        </h3>

        <p className="text-lg text-zinc-600 font-light leading-relaxed mb-8">
          {experience.description}
        </p>

        <div className="space-y-3">
          <h4 className="text-sm font-medium text-zinc-900 uppercase tracking-wide mb-4">
            Điểm Nổi Bật
          </h4>
          {experience.highlights.map((highlight, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
              className="flex items-start gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500 mt-2 flex-shrink-0" />
              <span className="text-zinc-700 font-light">{highlight}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}
