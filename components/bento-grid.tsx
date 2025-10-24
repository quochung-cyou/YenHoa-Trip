'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface BentoItem {
  title: string
  description: string
  imageUrl: string
  span: string
  tag: string
}

const bentoItems: BentoItem[] = [
  {
    title: 'Bản Yên Hòa',
    description: 'Bản làng biên giới thanh bình với 95 hộ dân người Thái, nơi "viên ngọc thô" chờ được khám phá',
    imageUrl: '/YenHoa-Trip/images/yen_hoa.jpg',
    span: 'md:col-span-2 md:row-span-2',
    tag: 'Du Lịch Cộng Đồng'
  },
  {
    title: 'Tháp Cổ Xốp Lợt',
    description: 'Di tích kiến trúc 350-400 năm tuổi, cao 30m với phù điêu tinh xảo',
    imageUrl: '/YenHoa-Trip/images/thap_yen_hoa.jpg',
    span: 'md:col-span-1 md:row-span-1',
    tag: 'Di Tích Lịch Sử'
  },
  {
    title: 'Ẩm Thực Người Thái',
    description: 'Thưởng thức cơm lám, cá sông Nậm Nơn và rượu cần truyền thống',
    imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
    span: 'md:col-span-1 md:row-span-1',
    tag: 'Ẩm Thực'
  },
  {
    title: 'Sông Nậm Nơn',
    description: 'Dòng sông biên giới kết nối Việt - Lào, trải nghiệm chèo thuyền kayak',
    imageUrl: '/YenHoa-Trip/images/du_thuyen_song_nậm nơn_ban_yen_hoa.jpg',
    span: 'md:col-span-1 md:row-span-2',
    tag: 'Phiêu Lưu'
  },
  {
    title: 'Dệt Thổ Cẩm',
    description: 'Làng nghề truyền thống với 100% hộ gia đình biết dệt, sản phẩm nổi tiếng',
    imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
    span: 'md:col-span-2 md:row-span-1',
    tag: 'Nghề Truyền Thống'
  }
]

export function BentoGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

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
            Điểm Đến Đặc Sắc
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Khám phá những trải nghiệm độc đáo tại Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[280px]">
          {bentoItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl cursor-pointer ${item.span}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <motion.img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredIndex === index ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{
                    opacity: hoveredIndex === index ? 1 : 1,
                    y: hoveredIndex === index ? -10 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Tag Badge */}
                  <motion.div
                    className="inline-block px-3 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-xs font-light mb-3"
                    animate={{
                      scale: hoveredIndex === index ? 1.05 : 1
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.tag}
                  </motion.div>

                  <h3 className="text-2xl md:text-3xl font-light tracking-tight mb-2">
                    {item.title}
                  </h3>
                  
                  <motion.p
                    className="text-sm font-light opacity-90"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: hoveredIndex === index ? 1 : 0,
                      height: hoveredIndex === index ? 'auto' : 0
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {item.description}
                  </motion.p>
                </motion.div>

                {/* Animated Corner Accent */}
                <motion.div
                  className="absolute top-0 right-0 w-20 h-20"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="absolute top-0 right-0 w-full h-full border-t-2 border-r-2 border-emerald-400 rounded-tr-3xl" />
                </motion.div>

                {/* Animated Bottom Border */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-white/40"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredIndex === index ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                  style={{ transformOrigin: 'left' }}
                />
              </div>

              {/* Shimmer Effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%' }}
                animate={{ x: hoveredIndex === index ? '100%' : '-100%' }}
                transition={{ duration: 0.8 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
