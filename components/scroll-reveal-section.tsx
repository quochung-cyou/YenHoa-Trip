'use client'

import { motion, useScroll, useTransform, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

interface ScrollRevealItem {
  title: string
  description: string
  imageUrl: string
  stats?: { label: string; value: string }[]
  link?: string
  linkText?: string
}

const items: ScrollRevealItem[] = [
  {
    title: 'Bản Làng Biên Giới',
    description: 'Bản Yên Hòa nằm ở xã Mỹ Lý, huyện Kỳ Sơn, tỉnh Nghệ An - nơi có đường biên giới giáp với Lào dài tới 43.5km. Đúng như tên gọi, đến với Yên Hòa, du khách sẽ cảm nhận được sự bình yên của bản làng cùng sự hòa nhã, hiếu khách của người dân nơi đây.',
    imageUrl: '/YenHoa-Trip/images/yen_hoa.jpg',
    stats: [
      { label: 'Hộ Dân', value: '95' },
      { label: 'Dân Số', value: '386' },
      { label: 'Biên Giới', value: '43.5km' }
    ],
    link: '/nghi-duong',
    linkText: 'Khám phá homestay'
  },
  {
    title: 'Tháp Cổ Xốp Lợt',
    description: 'Di tích kiến trúc nghệ thuật cấp tỉnh có tuổi đời 350-400 năm, cao 30m với phù điêu tinh xảo. Tháp được xây bằng gạch với hình tượng Phật, hoa sen, cúc, voi, ngựa... Đây là công trình tín ngưỡng quan trọng và linh thiêng của người dân bản Yên Hòa.',
    imageUrl: '/YenHoa-Trip/images/thap_xop_lot_yen_hoa.jpg',
    stats: [
      { label: 'Tuổi Đời', value: '350-400 năm' },
      { label: 'Chiều Cao', value: '30m' },
      { label: 'Di Tích', value: 'Cấp Tỉnh' }
    ],
    link: '/van-hoa',
    linkText: 'Thăm quan di tích'
  },
  {
    title: 'Làng Nghề Dệt Thổ Cẩm',
    description: 'Bản Yên Hòa được công nhận là làng nghề Dệt thổ cẩm từ cuối năm 2017. 100% hộ gia đình biết dệt, với nghề truyền thống lâu đời về trồng dâu, nuôi tằm, ươm tơ, dệt vải thổ cẩm. Sản phẩm không chỉ nổi tiếng trong tỉnh mà còn với nhân dân nước bạn Lào vùng biên giới.',
    imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
    stats: [
      { label: 'Hộ Biết Dệt', value: '100%' },
      { label: 'Công Nhận', value: '2017' },
      { label: 'Dân Tộc', value: 'Thái' }
    ],
    link: '/van-hoa',
    linkText: 'Học nghề dệt'
  }
]

export function ScrollRevealSection() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  return (
    <section ref={containerRef} className="relative py-32 px-4 bg-zinc-50">
      <div className="max-w-7xl mx-auto">
        {items.map((item, index) => (
          <ScrollRevealItem
            key={index}
            item={item}
            index={index}
            scrollProgress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  )
}

function ScrollRevealItem({
  item,
  index,
  scrollProgress
}: {
  item: ScrollRevealItem
  index: number
  scrollProgress: any
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const isEven = index % 2 === 0
  
  const y = useTransform(
    scrollProgress,
    [index * 0.25, (index + 1) * 0.25],
    [100, -100]
  )

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.8 }}
      className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-32 ${
        isEven ? '' : 'lg:grid-flow-dense'
      }`}
    >
      {/* Image */}
      <motion.div
        className={`relative group ${isEven ? '' : 'lg:col-start-2'}`}
        style={{ y }}
      >
        <div className="relative overflow-hidden rounded-3xl aspect-[4/3] shadow-2xl">
          <motion.img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.6 }}
          />
          
          {/* Overlay on Hover */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />

          {/* Stats Overlay */}
          {item.stats && (
            <motion.div
              className="absolute bottom-0 left-0 right-0 p-6"
              initial={{ y: 100, opacity: 0 }}
              whileHover={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="grid grid-cols-3 gap-4">
                {item.stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.1 }}
                  >
                    <div className="text-2xl font-light text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-xs text-white/80">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Animated Border */}
          <motion.div
            className="absolute inset-0 rounded-3xl"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-emerald-400 rounded-tl-3xl" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-blue-400 rounded-br-3xl" />
          </motion.div>
        </div>

        {/* Floating Accent */}
        <motion.div
          className="absolute -z-10 inset-0 bg-gradient-to-br from-emerald-400/20 to-blue-400/20 rounded-3xl blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      </motion.div>

      {/* Content */}
      <motion.div
        className={isEven ? '' : 'lg:col-start-1 lg:row-start-1'}
        initial={{ opacity: 0, x: isEven ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: isEven ? -50 : 50 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <motion.div
          className="inline-block px-4 py-2 rounded-full bg-emerald-500 text-white text-sm font-light mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Phần {index + 1}
        </motion.div>

        <motion.h3
          className="text-4xl md:text-5xl font-light tracking-tight text-zinc-900 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {item.title}
        </motion.h3>

        <motion.p
          className="text-lg text-zinc-600 font-light leading-relaxed mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          {item.description}
        </motion.p>

        {item.link && (
          <Link href={item.link}>
            <motion.div
              className="group relative overflow-hidden rounded-full bg-zinc-900 text-white px-8 py-4 font-light hover:bg-emerald-600 transition-colors duration-300 inline-flex items-center gap-3 cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>{item.linkText || 'Tìm Hiểu Thêm'}</span>
              <motion.svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </motion.svg>
              {/* Shimmer effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                animate={{ x: ['-100%', '100%'] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.div>
          </Link>
        )}
      </motion.div>
    </motion.div>
  )
}
