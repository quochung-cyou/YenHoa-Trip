'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'

interface GalleryImage {
  url: string
  title: string
}

const images: GalleryImage[] = [
  { url: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2940', title: 'Ruộng Bậc Thang' },
  { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874', title: 'Văn Hóa Dân Tộc' },
  { url: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2940', title: 'Cảnh Đẹp Thiên Nhiên' },
  { url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=80&w=2940', title: 'Núi Non Hùng Vĩ' },
  { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2940', title: 'Ẩm Thực Địa Phương' },
  { url: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=2940', title: 'Làng Nghề' },
  { url: 'https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=2940', title: 'Bình Minh' },
  { url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2940', title: 'Hoàng Hôn' }
]

export function CircularGallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [rotation, setRotation] = useState(0)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => (prev + 0.5) % 360)
    }, 50)

    return () => clearInterval(interval)
  }, [])

  const radius = 280
  const centerX = 0
  const centerY = 0

  return (
    <section className="relative py-32 px-4 bg-zinc-900 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-white mb-4">
            Thư Viện Hình Ảnh
          </h2>
          <p className="text-xl text-zinc-400 font-light max-w-2xl mx-auto">
            Những khoảnh khắc đẹp nhất của Bản Yên Hoà
          </p>
        </motion.div>

        <div className="relative h-[600px] flex items-center justify-center">
          {/* Center Circle */}
          <motion.div
            className="absolute w-40 h-40 rounded-full bg-zinc-800 flex items-center justify-center z-10 shadow-2xl overflow-hidden"
            animate={{
              scale: [1, 1.05, 1]
            }}
            transition={{
              scale: { duration: 3, repeat: Infinity, ease: 'easeInOut' }
            }}
          >
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2940')] bg-cover bg-center opacity-40" />
            <div className="relative z-10 text-center px-6">
              <div className="text-white text-2xl font-light mb-1">
                Bản Yên Hoà
              </div>
              <div className="text-white/70 text-xs font-light">
                Nghệ An
              </div>
            </div>
          </motion.div>

          {/* Circular Gallery */}
          <div className="relative w-full h-full flex items-center justify-center">
            {images.map((image, index) => {
              const angle = (index * 360) / images.length + rotation
              const radian = (angle * Math.PI) / 180
              const x = centerX + radius * Math.cos(radian)
              const y = centerY + radius * Math.sin(radian)

              return (
                <motion.div
                  key={index}
                  className="absolute"
                  style={{
                    left: '50%',
                    top: '50%',
                    x: x,
                    y: y,
                  }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <motion.div
                    className="relative group cursor-pointer"
                    animate={{
                      scale: hoveredIndex === index ? 1.3 : 1,
                      zIndex: hoveredIndex === index ? 20 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden shadow-2xl">
                      <img
                        src={image.url}
                        alt={image.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>

                    {/* Title on Hover */}
                    <motion.div
                      className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                      initial={{ opacity: 0, y: -10 }}
                      animate={{
                        opacity: hoveredIndex === index ? 1 : 0,
                        y: hoveredIndex === index ? 0 : -10
                      }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                        <span className="text-sm font-light text-zinc-900">
                          {image.title}
                        </span>
                      </div>
                    </motion.div>

                    {/* Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl"
                      animate={{
                        boxShadow: hoveredIndex === index
                          ? '0 0 30px rgba(16, 185, 129, 0.6)'
                          : '0 0 0px rgba(16, 185, 129, 0)'
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </motion.div>
              )
            })}
          </div>

          {/* Orbital Lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            <motion.circle
              cx="50%"
              cy="50%"
              r={radius}
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1"
              strokeDasharray="5,5"
              animate={{ rotate: 360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
