'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import Link from 'next/link'

const categories = [
  {
    title: 'Tour Văn Hóa',
    description: 'Khám phá tháp cổ Xốp Lợt, học nghề dệt thổ cẩm và tham gia lễ hội Tết Hoa Quả',
    imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
    href: '/van-hoa',
    tag: 'Văn Hóa Thái'
  },
  {
    title: 'Ẩm Thực Địa Phương',
    description: 'Thưởng thức cơm lám, cá sông Nậm Nơn, rượu cần và rêu sông',
    imageUrl: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
    href: '/am-thuc',
    tag: 'Ẩm Thực Thái'
  },
  {
    title: 'Phiêu Lưu Mạo Hiểm',
    description: 'Đi thuyền sông Nậm Nơn, chèo kayak, trekking biên giới và khám phá cầu treo',
    imageUrl: '/YenHoa-Trip/images/du_thuyen_song_nậm nơn_ban_yen_hoa.jpg',
    href: '/phieu-luu',
    tag: 'Mạo Hiểm'
  },
  {
    title: 'Nghỉ Dưỡng Thư Giãn',
    description: 'Homestay bản làng, ngắm cảnh sông Nậm Nơn và thăm quan tháp cổ',
    imageUrl: '/YenHoa-Trip/images/homestay_ban_yen_hoa.jpg',
    href: '/nghi-duong',
    tag: 'Thư Giãn'
  }
]

export function ExperienceCategories() {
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
            Chọn Trải Nghiệm Của Bạn
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Khám phá Bản Yên Hoà theo cách riêng của bạn
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <Link key={index} href={category.href}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl h-[400px] cursor-pointer"
              >
                {/* Image */}
                <div className="absolute inset-0">
                  <img
                    src={category.imageUrl}
                    alt={category.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/60 group-hover:bg-black/70 transition-colors duration-300" />
                </div>

                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                    transition={{ duration: 0.6, delay: index * 0.1 + 0.2 }}
                  >
                    {/* Tag */}
                    <div className="inline-block px-3 py-1 rounded-lg bg-white/20 backdrop-blur-sm text-xs font-light mb-3">
                      {category.tag}
                    </div>

                    <h3 className="text-2xl font-light tracking-tight mb-2">
                      {category.title}
                    </h3>
                    
                    <p className="text-sm font-light opacity-90 mb-6">
                      {category.description}
                    </p>

                    {/* Button with slide animation */}
                    <motion.div
                      className="relative overflow-hidden"
                      initial={{ opacity: 0, x: -20 }}
                      whileHover={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-sm font-light"
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>Tìm hiểu thêm ngay</span>
                        <motion.svg
                          className="w-4 h-4"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          animate={{ x: [0, 5, 0] }}
                          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </motion.svg>
                      </motion.div>
                    </motion.div>
                  </motion.div>

                  {/* Animated Bottom Border */}
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-1 bg-white/60"
                    initial={{ scaleX: 0 }}
                    whileHover={{ scaleX: 1 }}
                    transition={{ duration: 0.4 }}
                    style={{ transformOrigin: 'left' }}
                  />
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
