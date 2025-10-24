'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { DestinationCard } from './destination-card'

const destinations = [
  {
    title: 'Tháp Cổ Xốp Lợt',
    description: 'Di tích kiến trúc nghệ thuật cấp tỉnh có tuổi đời 350-400 năm, cao 30m với phù điêu tinh xảo',
    imageUrl: '/YenHoa-Trip/images/thap_xop_lot_yen_hoa.jpg',
  },
  {
    title: 'Sông Nậm Nơn',
    description: 'Dòng sông uốn cong thơ mộng, nơi trải nghiệm đi thuyền kayak và khám phá vẻ đẹp thiên nhiên',
    imageUrl: '/YenHoa-Trip/images/yen_hoa_song.jpg',
  },
  {
    title: 'Làng Nghề Dệt Thổ Cẩm',
    description: 'Làng nghề truyền thống với 100% hộ gia đình biết dệt, sản phẩm nổi tiếng cả nước bạn Lào',
    imageUrl: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
  },
]

export function DestinationsSection() {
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
            Điểm Đến Nổi Bật
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Khám phá những địa điểm tuyệt đẹp tại Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {destinations.map((destination, index) => (
            <DestinationCard
              key={destination.title}
              {...destination}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
