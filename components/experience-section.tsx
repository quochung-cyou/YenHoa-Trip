'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const experiences = [
  {
    title: 'Ẩm Thực Địa Phương',
    description: 'Thưởng thức cơm lam, thịt trâu gác bếp và các món ăn truyền thống đặc sắc',
    imageUrl: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=2874',
  },
  {
    title: 'Văn Hóa Dân Tộc',
    description: 'Trải nghiệm văn hóa độc đáo của người Thái, Mông, Dao',
    imageUrl: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?q=80&w=2940',
  },
  {
    title: 'Thiên Nhiên Hoang Sơ',
    description: 'Khám phá rừng nguyên sinh, suối nước trong và không khí trong lành',
    imageUrl: 'https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=2940',
  },
  {
    title: 'Làng Nghề Truyền Thống',
    description: 'Tìm hiểu nghề dệt thổ cẩm và các nghề thủ công truyền thống',
    imageUrl: 'https://images.unsplash.com/photo-1452860606245-08befc0ff44b?q=80&w=2940',
  },
]

export function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section className="relative py-32 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Trải Nghiệm Độc Đáo
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Tạo nên những kỷ niệm khó quên tại Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experiences.map((experience, index) => (
            <ExperienceCard key={experience.title} {...experience} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ExperienceCard({ title, description, imageUrl, index }: {
  title: string
  description: string
  imageUrl: string
  index: number
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay: index * 0.15 }}
      className="group relative overflow-hidden rounded-2xl h-[400px] cursor-pointer"
    >
      <div className="absolute inset-0">
        <motion.img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
      </div>

      <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
        <motion.h3
          className="mb-2 text-2xl font-light tracking-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.2 }}
        >
          {title}
        </motion.h3>
        <motion.p
          className="text-sm font-light opacity-90"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: index * 0.15 + 0.3 }}
        >
          {description}
        </motion.p>
      </div>
    </motion.div>
  )
}
