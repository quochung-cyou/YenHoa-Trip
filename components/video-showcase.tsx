'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface VideoItem {
  src: string
  title: string
  description: string
  poster?: string
}

const videos: VideoItem[] = [
  {
    src: 'https://cdn.pixabay.com/video/2023/05/02/160970-822708866_large.mp4',
    title: 'Thiên Nhiên Hùng Vĩ',
    description: 'Khám phá vẻ đẹp núi non hùng vĩ của Bản Yên Hoà',
    poster: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2940'
  },
  {
    src: 'https://cdn.pixabay.com/video/2022/10/25/136631-764260609_large.mp4',
    title: 'Văn Hóa Bản Địa',
    description: 'Trải nghiệm văn hóa độc đáo của người dân tộc thiểu số',
    poster: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874'
  },
  {
    src: 'https://cdn.pixabay.com/video/2023/04/21/159487-819771014_large.mp4',
    title: 'Ruộng Bậc Thang',
    description: 'Ngắm nhìn những thửa ruộng bậc thang xanh mướt',
    poster: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2940'
  }
]

export function VideoShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section className="relative py-32 px-4 bg-zinc-900">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-white mb-4">
            Khám Phá Qua Video
          </h2>
          <p className="text-xl text-zinc-400 font-light max-w-2xl mx-auto">
            Trải nghiệm trực quan vẻ đẹp của Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-2xl aspect-[9/16] cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Video */}
              <video
                src={video.src}
                poster={video.poster}
                loop
                muted
                playsInline
                autoPlay
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  transform: hoveredIndex === index ? 'scale(1.1)' : 'scale(1)',
                  transition: 'transform 0.6s ease'
                }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/60" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                >
                  <h3 className="text-2xl font-light tracking-tight mb-2">
                    {video.title}
                  </h3>
                  <motion.p
                    className="text-sm font-light opacity-90"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0.9,
                      height: hoveredIndex === index ? 'auto' : 'auto'
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {video.description}
                  </motion.p>
                </motion.div>

                {/* Animated Border */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white/60"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>

              {/* Play Icon Overlay */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-0 h-0 border-l-[16px] border-l-white border-t-[10px] border-t-transparent border-b-[10px] border-b-transparent ml-1" />
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
