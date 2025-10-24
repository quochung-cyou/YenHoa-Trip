'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

export function ParallaxSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute inset-0"
      >
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img
          src="https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=2940"
          alt="Vietnam landscape"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-20 flex h-full items-center justify-center px-4"
      >
        <div className="text-center text-white max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-light tracking-tight mb-6">
            Vùng Đất Vẻ Đẹp Bất Diễn
          </h2>
          <p className="text-xl md:text-2xl font-light opacity-90">
            Nơi mỗi khoảnh khắc trở thành kỷ niệm đáng trân trọng
          </p>
        </div>
      </motion.div>
    </section>
  )
}
