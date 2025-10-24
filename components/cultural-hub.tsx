'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface Phrase {
  vietnamese: string
  thai: string
  pronunciation: string
  category: string
}

const phrases: Phrase[] = [
  { vietnamese: 'Xin chào', thai: 'ສະບາຍດີ', pronunciation: 'Sa-bai-dee', category: 'Chào hỏi' },
  { vietnamese: 'Cảm ơn', thai: 'ຂອບໃຈ', pronunciation: 'Khop-chai', category: 'Chào hỏi' },
  { vietnamese: 'Tạm biệt', thai: 'ລາກ່ອນ', pronunciation: 'La-korn', category: 'Chào hỏi' },
  { vietnamese: 'Bao nhiêu tiền?', thai: 'ເທົ່າໃດ?', pronunciation: 'Thao-dai?', category: 'Mua sắm' },
  { vietnamese: 'Rất ngon', thai: 'ແຊບຫຼາຍ', pronunciation: 'Saep-lai', category: 'Ẩm thực' },
  { vietnamese: 'Tôi yêu Yên Hòa', thai: 'ຂ້ອຍຮັກເຢນໂຮ້າ', pronunciation: 'Khoy-hak Yen-hoa', category: 'Cảm xúc' },
]

interface CulturalItem {
  name: string
  description: string
  image: string
  category: string
}

const culturalItems: CulturalItem[] = [
  {
    name: 'Khung Cửi Dệt',
    description: 'Công cụ truyền thống để dệt vải thổ cẩm, được truyền từ thế hệ này sang thế hệ khác',
    image: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
    category: 'Nghề thủ công'
  },
  {
    name: 'Gùi',
    description: 'Chiếc giỏ tre đặc trưng của người Thái, dùng để đựng đồ khi lên rẫy',
    image: '/YenHoa-Trip/images/yen_hoa.jpg',
    category: 'Đồ dùng'
  },
  {
    name: 'Bếp Lửa',
    description: 'Trung tâm của ngôi nhà sàn, nơi gia đình quây quần và kể chuyện',
    image: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
    category: 'Kiến trúc'
  },
]

export function CulturalHub() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [playingPhrase, setPlayingPhrase] = useState<string | null>(null)
  const [selectedItem, setSelectedItem] = useState<CulturalItem | null>(null)

  const categories = ['all', 'Chào hỏi', 'Mua sắm', 'Ẩm thực', 'Cảm xúc']
  
  const filteredPhrases = selectedCategory === 'all' 
    ? phrases 
    : phrases.filter(p => p.category === selectedCategory)

  const playPronunciation = (phrase: string) => {
    setPlayingPhrase(phrase)
    // Simulate audio playback
    setTimeout(() => setPlayingPhrase(null), 1000)
  }

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-br from-amber-50 via-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Trạm Văn Hóa Tương Tác
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Khám phá ngôn ngữ và văn hóa độc đáo của người Thái tại Bản Yên Hòa
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Language Learning Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-light text-zinc-900">Học Tiếng Thái</h3>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-light transition-all ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                  }`}
                >
                  {cat === 'all' ? 'Tất cả' : cat}
                </button>
              ))}
            </div>

            {/* Phrases */}
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
              {filteredPhrases.map((phrase, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group relative bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-4 hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => playPronunciation(phrase.vietnamese)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-lg font-light text-zinc-900 mb-1">{phrase.vietnamese}</p>
                      <p className="text-2xl font-normal text-orange-600 mb-1">{phrase.thai}</p>
                      <p className="text-sm font-light text-zinc-600 italic">"{phrase.pronunciation}"</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                        playingPhrase === phrase.vietnamese
                          ? 'bg-gradient-to-r from-orange-500 to-red-500 shadow-lg'
                          : 'bg-white group-hover:bg-gradient-to-r group-hover:from-orange-500 group-hover:to-red-500'
                      }`}
                    >
                      <svg 
                        className={`w-6 h-6 transition-colors ${
                          playingPhrase === phrase.vietnamese ? 'text-white' : 'text-orange-500 group-hover:text-white'
                        }`} 
                        fill="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        {playingPhrase === phrase.vietnamese ? (
                          <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                        ) : (
                          <path d="M8 5v14l11-7z" />
                        )}
                      </svg>
                    </motion.button>
                  </div>
                  
                  {playingPhrase === phrase.vietnamese && (
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 1 }}
                      className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-500 to-red-500 rounded-b-2xl"
                      style={{ transformOrigin: 'left' }}
                    />
                  )}
                </motion.div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-orange-100 to-red-100 rounded-xl">
              <p className="text-sm font-light text-zinc-700">
                💡 <strong>Mẹo:</strong> Nhấn vào biểu tượng loa để nghe phát âm từ người bản địa!
              </p>
            </div>
          </motion.div>

          {/* Virtual House Tour Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-xl"
          >
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-2xl font-light text-zinc-900">Khám Phá Nhà Sàn</h3>
            </div>

            {/* Main Display */}
            <div className="mb-6 rounded-2xl overflow-hidden">
              <div className="relative aspect-video bg-gradient-to-br from-emerald-100 to-teal-100">
                <img
                  src={selectedItem?.image || '/YenHoa-Trip/images/yen_hoa.jpg'}
                  alt={selectedItem?.name || 'Nhà sàn người Thái'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                {selectedItem && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute bottom-0 left-0 right-0 p-6 text-white"
                  >
                    <p className="text-xs font-light opacity-80 mb-1">{selectedItem.category}</p>
                    <h4 className="text-2xl font-light mb-2">{selectedItem.name}</h4>
                    <p className="text-sm font-light opacity-90">{selectedItem.description}</p>
                  </motion.div>
                )}
              </div>
            </div>

            {/* Interactive Items */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {culturalItems.map((item, index) => (
                <motion.button
                  key={index}
                  onClick={() => setSelectedItem(item)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative aspect-square rounded-xl overflow-hidden ${
                    selectedItem?.name === item.name ? 'ring-4 ring-emerald-500' : ''
                  }`}
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                    <p className="text-white text-xs font-light">{item.name}</p>
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Sound Ambient Section */}
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                </svg>
                <h4 className="text-lg font-light text-zinc-900">Âm Thanh Núi Rừng</h4>
              </div>
              <div className="space-y-2">
                {['Tiếng suối chảy', 'Tiếng chim hót Pù Mát', 'Tiếng khèn truyền thống'].map((sound, index) => (
                  <motion.button
                    key={index}
                    whileHover={{ x: 5 }}
                    className="w-full flex items-center justify-between p-3 bg-white rounded-xl hover:shadow-md transition-all group"
                  >
                    <span className="text-sm font-light text-zinc-700">{sound}</span>
                    <div className="w-8 h-8 rounded-full bg-emerald-100 group-hover:bg-emerald-500 flex items-center justify-center transition-colors">
                      <svg className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
