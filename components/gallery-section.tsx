'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const galleryImages = [
  {
    url: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2940',
    span: 'md:col-span-2 md:row-span-2',
  },
  {
    url: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2940',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?q=80&w=2940',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874',
    span: 'md:col-span-1 md:row-span-1',
  },
  {
    url: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2940',
    span: 'md:col-span-1 md:row-span-1',
  },
]

export function GallerySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-32 px-4 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Hành Trình Hình Ảnh
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Những khoảnh khắc đẹp nhất của Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
          {galleryImages.map((image, index) => (
            <GalleryItem key={index} imageUrl={image.url} span={image.span} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function GalleryItem({ imageUrl, span, index }: { imageUrl: string; span: string; index: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`group relative overflow-hidden rounded-xl ${span}`}
    >
      <motion.img
        src={imageUrl}
        alt="Vietnam"
        className="h-full w-full object-cover"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.6 }}
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
    </motion.div>
  )
}
