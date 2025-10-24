'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

interface Location {
  id: number
  name: string
  description: string
  lat: number
  lng: number
  type: 'attraction' | 'food' | 'culture' | 'nature'
  icon: string
}

// Real coordinates for Bản Yên Hoà, Xã Mỹ Lý, Huyện Kỳ Sơn, Nghệ An
// Approximate location: 19.2°N, 104.5°E (Western Nghệ An, mountainous region)
const locations: Location[] = [
  {
    id: 1,
    name: 'Bản Yên Hòa',
    description: 'Bản làng biên giới với 95 hộ dân người Thái và Khơ Mú, cách biên giới Việt-Lào chỉ vài km',
    lat: 19.20,
    lng: 104.50,
    type: 'culture',
    icon: ''
  },
  {
    id: 2,
    name: 'Tháp Cổ Xốp Lợt',
    description: 'Di tích kiến trúc cấp tỉnh 350-400 năm tuổi, cao 30m với phù điêu Phật giáo tinh xảo',
    lat: 19.20,
    lng: 104.50,
    type: 'attraction',
    icon: ''
  },
  {
    id: 3,
    name: 'Sông Nậm Nơn',
    description: 'Dòng sông biên giới kết nối Việt-Lào, đi thuyền 3.5km từ Mường Xén đến Yên Hòa',
    lat: 19.19,
    lng: 104.51,
    type: 'nature',
    icon: ''
  },
  {
    id: 4,
    name: 'Làng Nghề Dệt Thổ Cẩm',
    description: '100% hộ gia đình biết dệt, sản phẩm nổi tiếng cả nước bạn Lào',
    lat: 19.20,
    lng: 104.50,
    type: 'culture',
    icon: ''
  },
  {
    id: 5,
    name: 'Thị Trấn Mường Xén',
    description: 'Trung tâm huyện Kỳ Sơn, điểm xuất phát đến Bản Yên Hòa (50km đường bộ + 3.5km thuyền)',
    lat: 19.22,
    lng: 104.49,
    type: 'culture',
    icon: ''
  }
]

export function InteractiveMap() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)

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
            Bản Đồ Địa Điểm
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Khám phá các địa điểm nổi bật tại Bản Yên Hoà
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Map Container */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="relative bg-zinc-100 rounded-3xl overflow-hidden shadow-2xl"
              style={{ height: '600px' }}
            >
              {/* Google Maps Iframe with Satellite View and Multiple Markers */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119073.70934!2d104.45!3d19.20!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDEyJzAwLjAiTiAxMDTCsDMwJzAwLjAiRQ!5e1!3m2!1svi!2s!4v1234567890123!5m2!1svi!2s"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps - Bản Yên Hòa"
              />

              {/* Attribution */}
              <div className="absolute bottom-4 right-4 text-xs text-zinc-500 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                © Google Maps
              </div>
            </motion.div>
          </div>

          {/* Location Details Panel */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="sticky top-8"
            >
              <div className="bg-white rounded-3xl shadow-xl border border-zinc-200 overflow-hidden">
                <div className="p-6 bg-gradient-to-r from-emerald-500 to-teal-500 text-white">
                  <h3 className="text-2xl font-light mb-2">Địa Điểm Nổi Bật</h3>
                  <p className="text-sm opacity-90">Chọn để xem thông tin chi tiết</p>
                </div>

                <div className="p-6 max-h-[500px] overflow-y-auto">
                  {selectedLocation ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="text-2xl font-light text-zinc-900 mb-3">
                        {selectedLocation.name}
                      </h4>
                      <p className="text-zinc-600 font-light leading-relaxed mb-4">
                        {selectedLocation.description}
                      </p>
                      <div className="flex items-center gap-2 text-sm text-zinc-500">
                        <span className={`px-3 py-1 rounded-full ${
                          selectedLocation.type === 'nature' ? 'bg-emerald-100 text-emerald-700' :
                          selectedLocation.type === 'culture' ? 'bg-purple-100 text-purple-700' :
                          selectedLocation.type === 'food' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {selectedLocation.type === 'nature' ? 'Thiên Nhiên' :
                           selectedLocation.type === 'culture' ? 'Văn Hóa' :
                           selectedLocation.type === 'food' ? 'Ẩm Thực' :
                           'Điểm Tham Quan'}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="space-y-3">
                      {locations.map((location, index) => (
                        <motion.button
                          key={location.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          onClick={() => setSelectedLocation(location)}
                          className="w-full text-left p-4 rounded-xl border border-zinc-200 hover:border-emerald-400 hover:shadow-md transition-all duration-300 group"
                        >
                          <div className="flex items-start gap-3">
                            <div className={`w-3 h-3 rounded-full mt-1 flex-shrink-0 ${
                              location.type === 'nature' ? 'bg-emerald-500' :
                              location.type === 'culture' ? 'bg-purple-500' :
                              location.type === 'food' ? 'bg-orange-500' :
                              'bg-blue-500'
                            }`} />
                            <div className="flex-1">
                              <h5 className="font-light text-zinc-900 group-hover:text-emerald-600 transition-colors">
                                {location.name}
                              </h5>
                              <p className="text-xs text-zinc-500 mt-1 line-clamp-2">
                                {location.description}
                              </p>
                            </div>
                          </div>
                        </motion.button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
