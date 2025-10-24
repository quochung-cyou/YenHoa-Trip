'use client'

import { motion, useInView, Reorder } from 'framer-motion'
import { useRef, useState } from 'react'

interface Activity {
  id: string
  name: string
  duration: string
  category: string
  icon: string
}

interface DayPlan {
  day: number
  activities: Activity[]
}

const availableActivities: Activity[] = [
  { id: 'trek-pumat', name: 'Trekking Vườn Quốc Gia Pù Mát', duration: '4-6 giờ', category: 'Phiêu lưu', icon: '🥾' },
  { id: 'waterfall', name: 'Tắm thác Kèm', duration: '2-3 giờ', category: 'Phiêu lưu', icon: '💦' },
  { id: 'weaving', name: 'Học dệt vải thổ cẩm', duration: '2 giờ', category: 'Văn hóa', icon: '🧵' },
  { id: 'kayak', name: 'Chèo kayak sông Nậm Nơn', duration: '3 giờ', category: 'Phiêu lưu', icon: '🚣' },
  { id: 'dinner', name: 'Ăn tối cùng người dân', duration: '2 giờ', category: 'Ẩm thực', icon: '🍜' },
  { id: 'tower', name: 'Thăm Tháp Cổ Xốp Lợt', duration: '1-2 giờ', category: 'Văn hóa', icon: '🏛️' },
  { id: 'market', name: 'Chợ phiên Kỳ Sơn', duration: '2 giờ', category: 'Mua sắm', icon: '🛍️' },
  { id: 'homestay', name: 'Trải nghiệm homestay', duration: 'Cả ngày', category: 'Nghỉ ngơi', icon: '🏠' },
  { id: 'sunrise', name: 'Ngắm bình minh trên núi', duration: '1 giờ', category: 'Thiên nhiên', icon: '🌅' },
  { id: 'cooking', name: 'Học nấu ăn truyền thống', duration: '2-3 giờ', category: 'Ẩm thực', icon: '👨‍🍳' },
]

export function ItineraryBuilder() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [numDays, setNumDays] = useState(3)
  const [dayPlans, setDayPlans] = useState<DayPlan[]>([
    { day: 1, activities: [] },
    { day: 2, activities: [] },
    { day: 3, activities: [] },
  ])
  const [selectedDay, setSelectedDay] = useState(1)
  const [filterCategory, setFilterCategory] = useState<string>('all')

  const categories = ['all', 'Phiêu lưu', 'Văn hóa', 'Ẩm thực', 'Thiên nhiên', 'Nghỉ ngơi', 'Mua sắm']

  const updateNumDays = (days: number) => {
    setNumDays(days)
    const newPlans: DayPlan[] = []
    for (let i = 1; i <= days; i++) {
      const existingPlan = dayPlans.find(p => p.day === i)
      newPlans.push(existingPlan || { day: i, activities: [] })
    }
    setDayPlans(newPlans)
    if (selectedDay > days) setSelectedDay(days)
  }

  const addActivity = (activity: Activity) => {
    const newPlans = dayPlans.map(plan => {
      if (plan.day === selectedDay) {
        // Check if activity already exists
        if (!plan.activities.find(a => a.id === activity.id)) {
          return { ...plan, activities: [...plan.activities, activity] }
        }
      }
      return plan
    })
    setDayPlans(newPlans)
  }

  const removeActivity = (activityId: string) => {
    const newPlans = dayPlans.map(plan => {
      if (plan.day === selectedDay) {
        return { ...plan, activities: plan.activities.filter(a => a.id !== activityId) }
      }
      return plan
    })
    setDayPlans(newPlans)
  }

  const updateActivityOrder = (newActivities: Activity[]) => {
    const newPlans = dayPlans.map(plan => {
      if (plan.day === selectedDay) {
        return { ...plan, activities: newActivities }
      }
      return plan
    })
    setDayPlans(newPlans)
  }

  const exportItinerary = () => {
    const itineraryText = dayPlans.map(plan => {
      const activitiesText = plan.activities.map(a => `  - ${a.icon} ${a.name} (${a.duration})`).join('\n')
      return `Ngày ${plan.day}:\n${activitiesText || '  Chưa có hoạt động'}`
    }).join('\n\n')

    const blob = new Blob([`Lịch Trình Du Lịch Bản Yên Hòa\n\n${itineraryText}`], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'lich-trinh-yen-hoa.txt'
    a.click()
    URL.revokeObjectURL(url)
  }

  const filteredActivities = filterCategory === 'all' 
    ? availableActivities 
    : availableActivities.filter(a => a.category === filterCategory)

  const currentDayPlan = dayPlans.find(p => p.day === selectedDay)

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Tạo Lịch Trình Của Bạn
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Kéo thả các hoạt động để tạo lịch trình du lịch hoàn hảo
          </p>
        </motion.div>

        {/* Days Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white rounded-3xl p-6 shadow-xl mb-8"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-light text-zinc-900">Số ngày du lịch</h3>
            <span className="text-2xl font-light text-indigo-600">{numDays} ngày</span>
          </div>
          <input
            type="range"
            min="1"
            max="7"
            value={numDays}
            onChange={(e) => updateNumDays(Number(e.target.value))}
            className="w-full h-2 bg-zinc-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
          />
          <div className="flex justify-between text-xs text-zinc-500 mt-2">
            <span>1 ngày</span>
            <span>7 ngày</span>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Available Activities */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <div className="bg-white rounded-3xl p-6 shadow-xl sticky top-4">
              <h3 className="text-2xl font-light text-zinc-900 mb-4">Hoạt Động</h3>
              
              {/* Category Filter */}
              <div className="flex flex-wrap gap-2 mb-4">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilterCategory(cat)}
                    className={`px-3 py-1 rounded-full text-xs font-light transition-all ${
                      filterCategory === cat
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    {cat === 'all' ? 'Tất cả' : cat}
                  </button>
                ))}
              </div>

              <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
                {filteredActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    onClick={() => addActivity(activity)}
                    className="group cursor-pointer bg-gradient-to-r from-indigo-50 to-purple-50 hover:from-indigo-100 hover:to-purple-100 rounded-xl p-4 transition-all hover:shadow-md"
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{activity.icon}</span>
                      <div className="flex-1">
                        <h4 className="text-sm font-light text-zinc-900 mb-1">{activity.name}</h4>
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-zinc-600">{activity.duration}</span>
                          <span className="text-xs text-indigo-600">• {activity.category}</span>
                        </div>
                      </div>
                      <motion.div
                        whileHover={{ scale: 1.2 }}
                        className="w-6 h-6 rounded-full bg-white group-hover:bg-indigo-600 flex items-center justify-center transition-colors"
                      >
                        <svg className="w-4 h-4 text-indigo-600 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Itinerary Builder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl p-6 shadow-xl">
              {/* Day Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {dayPlans.map((plan) => (
                  <button
                    key={plan.day}
                    onClick={() => setSelectedDay(plan.day)}
                    className={`flex-shrink-0 px-6 py-3 rounded-xl font-light transition-all ${
                      selectedDay === plan.day
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                    }`}
                  >
                    Ngày {plan.day}
                    {plan.activities.length > 0 && (
                      <span className="ml-2 text-xs opacity-75">({plan.activities.length})</span>
                    )}
                  </button>
                ))}
              </div>

              {/* Activities List */}
              <div className="min-h-[400px]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-light text-zinc-900">
                    Lịch trình Ngày {selectedDay}
                  </h3>
                  {currentDayPlan && currentDayPlan.activities.length > 0 && (
                    <span className="text-sm text-zinc-600 font-light">
                      {currentDayPlan.activities.length} hoạt động
                    </span>
                  )}
                </div>

                {currentDayPlan && currentDayPlan.activities.length > 0 ? (
                  <Reorder.Group
                    axis="y"
                    values={currentDayPlan.activities}
                    onReorder={updateActivityOrder}
                    className="space-y-3"
                  >
                    {currentDayPlan.activities.map((activity, index) => (
                      <Reorder.Item
                        key={activity.id}
                        value={activity}
                        className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-4 cursor-move hover:shadow-md transition-all"
                      >
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white flex items-center justify-center text-sm font-light">
                            {index + 1}
                          </div>
                          <span className="text-3xl">{activity.icon}</span>
                          <div className="flex-1">
                            <h4 className="text-lg font-light text-zinc-900 mb-1">{activity.name}</h4>
                            <div className="flex items-center gap-3 text-sm text-zinc-600">
                              <span>⏱️ {activity.duration}</span>
                              <span>• {activity.category}</span>
                            </div>
                          </div>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeActivity(activity.id)}
                            className="flex-shrink-0 w-8 h-8 rounded-full bg-red-100 hover:bg-red-500 text-red-600 hover:text-white flex items-center justify-center transition-all"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </motion.button>
                        </div>
                      </Reorder.Item>
                    ))}
                  </Reorder.Group>
                ) : (
                  <div className="flex flex-col items-center justify-center h-[400px] text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-r from-indigo-100 to-purple-100 flex items-center justify-center mb-4">
                      <svg className="w-10 h-10 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                    <p className="text-lg font-light text-zinc-600 mb-2">
                      Chưa có hoạt động nào
                    </p>
                    <p className="text-sm font-light text-zinc-500">
                      Nhấn vào các hoạt động bên trái để thêm vào lịch trình
                    </p>
                  </div>
                )}
              </div>

              {/* Export Button */}
              <div className="mt-8 pt-6 border-t border-zinc-200">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={exportItinerary}
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-light text-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
                >
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Xuất Lịch Trình
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
