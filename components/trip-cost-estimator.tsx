'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'

interface CostBreakdown {
  transport: number
  accommodation: number
  food: number
  activities: number
}

export function TripCostEstimator() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [visitorType, setVisitorType] = useState<'domestic' | 'international'>('domestic')
  const [days, setDays] = useState(3)
  const [people, setPeople] = useState(2)
  const [style, setStyle] = useState<'budget' | 'standard' | 'comfort'>('standard')
  const [showResult, setShowResult] = useState(false)
  const [breakdown, setBreakdown] = useState<CostBreakdown>({ transport: 0, accommodation: 0, food: 0, activities: 0 })
  const [total, setTotal] = useState(0)

  const exchangeRate = 24000 // VND to USD

  const calculateCost = () => {
    let transportBase = visitorType === 'international' ? 2000000 : 800000
    let accommodationPerDay = style === 'budget' ? 200000 : style === 'standard' ? 350000 : 600000
    let foodPerDay = style === 'budget' ? 150000 : style === 'standard' ? 250000 : 400000
    let activitiesPerDay = style === 'budget' ? 100000 : style === 'standard' ? 200000 : 350000

    const transport = transportBase * people
    const accommodation = accommodationPerDay * days * people
    const food = foodPerDay * days * people
    const activities = activitiesPerDay * days * people

    setBreakdown({ transport, accommodation, food, activities })
    setTotal(transport + accommodation + food + activities)
    setShowResult(true)
  }

  useEffect(() => {
    if (showResult) {
      calculateCost()
    }
  }, [visitorType, days, people, style])

  const formatVND = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount)
  }

  const formatUSD = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount / exchangeRate)
  }

  const getPercentage = (part: number) => {
    return total > 0 ? Math.round((part / total) * 100) : 0
  }

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-br from-emerald-50 via-white to-blue-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Ước Tính Chi Phí
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Lên kế hoạch chuyến đi của bạn với công cụ tính toán chi phí thông minh
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <h3 className="text-2xl font-light text-zinc-900 mb-6">Thông Tin Chuyến Đi</h3>
            
            {/* Visitor Type */}
            <div className="mb-6">
              <label className="block text-sm font-light text-zinc-700 mb-3">Bạn là khách</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setVisitorType('domestic')}
                  className={`py-3 px-4 rounded-xl font-light transition-all ${
                    visitorType === 'domestic'
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Việt Nam
                </button>
                <button
                  onClick={() => setVisitorType('international')}
                  className={`py-3 px-4 rounded-xl font-light transition-all ${
                    visitorType === 'international'
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Quốc Tế
                </button>
              </div>
            </div>

            {/* Days */}
            <div className="mb-6">
              <label className="block text-sm font-light text-zinc-700 mb-3">
                Số ngày: <span className="text-emerald-600 font-normal">{days} ngày</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-zinc-500 mt-1">
                <span>1 ngày</span>
                <span>10 ngày</span>
              </div>
            </div>

            {/* People */}
            <div className="mb-6">
              <label className="block text-sm font-light text-zinc-700 mb-3">
                Số người: <span className="text-emerald-600 font-normal">{people} người</span>
              </label>
              <input
                type="range"
                min="1"
                max="10"
                value={people}
                onChange={(e) => setPeople(Number(e.target.value))}
                className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
              <div className="flex justify-between text-xs text-zinc-500 mt-1">
                <span>1 người</span>
                <span>10 người</span>
              </div>
            </div>

            {/* Travel Style */}
            <div className="mb-8">
              <label className="block text-sm font-light text-zinc-700 mb-3">Phong cách du lịch</label>
              <div className="grid grid-cols-3 gap-2">
                <button
                  onClick={() => setStyle('budget')}
                  className={`py-3 px-2 rounded-xl text-sm font-light transition-all ${
                    style === 'budget'
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Tiết Kiệm
                </button>
                <button
                  onClick={() => setStyle('standard')}
                  className={`py-3 px-2 rounded-xl text-sm font-light transition-all ${
                    style === 'standard'
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Tiêu Chuẩn
                </button>
                <button
                  onClick={() => setStyle('comfort')}
                  className={`py-3 px-2 rounded-xl text-sm font-light transition-all ${
                    style === 'comfort'
                      ? 'bg-emerald-600 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  Thoải Mái
                </button>
              </div>
            </div>

            <motion.button
              onClick={calculateCost}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-light text-lg shadow-lg hover:shadow-xl transition-all"
            >
              Tính Chi Phí
            </motion.button>
          </motion.div>

          {/* Result Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-br from-emerald-600 to-emerald-700 rounded-3xl p-8 shadow-xl text-white"
          >
            <h3 className="text-2xl font-light mb-6">Chi Phí Dự Kiến</h3>
            
            {showResult ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                {/* Total Cost */}
                <div className="mb-8 p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
                  <p className="text-sm font-light opacity-90 mb-2">Tổng Chi Phí</p>
                  <p className="text-4xl font-light mb-2">{formatVND(total)}</p>
                  <p className="text-lg font-light opacity-80">{formatUSD(total)}</p>
                </div>

                {/* Breakdown */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-blue-300"></div>
                      <span className="text-sm font-light">Di chuyển</span>
                    </div>
                    <span className="text-sm font-light">{getPercentage(breakdown.transport)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getPercentage(breakdown.transport)}%` }}
                      transition={{ duration: 1, delay: 0.2 }}
                      className="bg-blue-300 h-2 rounded-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
                      <span className="text-sm font-light">Lưu trú</span>
                    </div>
                    <span className="text-sm font-light">{getPercentage(breakdown.accommodation)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getPercentage(breakdown.accommodation)}%` }}
                      transition={{ duration: 1, delay: 0.4 }}
                      className="bg-yellow-300 h-2 rounded-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-pink-300"></div>
                      <span className="text-sm font-light">Ăn uống</span>
                    </div>
                    <span className="text-sm font-light">{getPercentage(breakdown.food)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getPercentage(breakdown.food)}%` }}
                      transition={{ duration: 1, delay: 0.6 }}
                      className="bg-pink-300 h-2 rounded-full"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-purple-300"></div>
                      <span className="text-sm font-light">Hoạt động</span>
                    </div>
                    <span className="text-sm font-light">{getPercentage(breakdown.activities)}%</span>
                  </div>
                  <div className="w-full bg-white/20 rounded-full h-2">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${getPercentage(breakdown.activities)}%` }}
                      transition={{ duration: 1, delay: 0.8 }}
                      className="bg-purple-300 h-2 rounded-full"
                    />
                  </div>
                </div>

                <div className="mt-8 p-4 bg-white/10 backdrop-blur-sm rounded-xl">
                  <p className="text-xs font-light opacity-80">
                    💡 Đây là chi phí tham khảo để bạn chuẩn bị tốt hơn! Chi phí thực tế có thể thay đổi tùy theo mùa và lựa chọn cá nhân.
                  </p>
                </div>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[400px]">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                    <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <p className="text-lg font-light opacity-80">
                    Điền thông tin và nhấn "Tính Chi Phí"<br />để xem ước tính chi phí chuyến đi
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
