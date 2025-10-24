'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

interface Story {
  id: string
  title: string
  excerpt: string
  author: string
  date: string
  image: string
  category: string
  readTime: string
}

const stories: Story[] = [
  {
    id: '1',
    title: 'Hành Trình Tìm Về Cội Nguồn',
    excerpt: 'Câu chuyện về bà Lò Thị Mai, người phụ nữ Thái 78 tuổi, vẫn ngày ngày ngồi bên khung cửi dệt những tấm thổ cẩm truyền thống...',
    author: 'Nguyễn Minh Anh',
    date: '15/10/2024',
    image: '/YenHoa-Trip/images/van_hoa_nguoi_thai_ban_yen_hoa.jpg',
    category: 'Văn hóa',
    readTime: '5 phút'
  },
  {
    id: '2',
    title: 'Bình Minh Trên Đỉnh Pù Mát',
    excerpt: 'Trải nghiệm leo núi 3 ngày 2 đêm qua Vườn Quốc gia Pù Mát, nơi thiên nhiên còn nguyên sơ và hoang dã nhất Việt Nam...',
    author: 'Trần Hoàng Long',
    date: '08/10/2024',
    image: '/YenHoa-Trip/images/yen_hoa.jpg',
    category: 'Phiêu lưu',
    readTime: '8 phút'
  },
  {
    id: '3',
    title: 'Hương Vị Núi Rừng',
    excerpt: 'Khám phá ẩm thực độc đáo của người Thái: từ cơm lám thơm nức mùi tre, cá suối nướng tươi ngon, đến rượu cần đậm đà...',
    author: 'Phạm Thu Hà',
    date: '01/10/2024',
    image: '/YenHoa-Trip/images/am_thuc_ban_yen_hoa.jpg',
    category: 'Ẩm thực',
    readTime: '6 phút'
  },
  {
    id: '4',
    title: 'Tháp Cổ Và Những Bí Ẩn',
    excerpt: 'Tháp Cổ Xốp Lợt - công trình kiến trúc 400 năm tuổi với những câu chuyện huyền bí chưa được giải mã...',
    author: 'Lê Văn Đức',
    date: '25/09/2024',
    image: '/YenHoa-Trip/images/thap_yen_hoa.jpg',
    category: 'Lịch sử',
    readTime: '7 phút'
  },
  {
    id: '5',
    title: 'Dòng Sông Biên Giới',
    excerpt: 'Chèo kayak trên sông Nậm Nơn, ranh giới tự nhiên giữa Việt Nam và Lào, trải nghiệm độc đáo không thể bỏ lỡ...',
    author: 'Hoàng Minh Tuấn',
    date: '18/09/2024',
    image: '/YenHoa-Trip/images/du_thuyen_song_nậm nơn_ban_yen_hoa.jpg',
    category: 'Phiêu lưu',
    readTime: '5 phút'
  },
  {
    id: '6',
    title: 'Một Đêm Ở Homestay',
    excerpt: 'Trải nghiệm sống cùng gia đình người Thái, từ việc nấu ăn, dệt vải, đến những câu chuyện bên bếp lửa...',
    author: 'Vũ Thị Lan',
    date: '10/09/2024',
    image: '/YenHoa-Trip/images/yen_hoa.jpg',
    category: 'Trải nghiệm',
    readTime: '6 phút'
  }
]

export function StoryWall() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [hoveredStory, setHoveredStory] = useState<string | null>(null)

  const categories = ['all', 'Văn hóa', 'Phiêu lưu', 'Ẩm thực', 'Lịch sử', 'Trải nghiệm']
  
  const filteredStories = selectedCategory === 'all' 
    ? stories 
    : stories.filter(s => s.category === selectedCategory)

  return (
    <section ref={ref} className="relative py-32 px-4 bg-gradient-to-br from-slate-50 via-zinc-50 to-stone-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Câu Chuyện Từ Yên Hòa
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto mb-8">
            Những trải nghiệm chân thực từ du khách và cộng đồng địa phương
          </p>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2 rounded-full font-light transition-all ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-slate-700 to-zinc-800 text-white shadow-lg'
                    : 'bg-white text-zinc-700 hover:bg-zinc-100 shadow-md'
                }`}
              >
                {cat === 'all' ? 'Tất cả' : cat}
              </button>
            ))}
          </motion.div>
        </motion.div>

        {/* Stories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredStories.map((story, index) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredStory(story.id)}
              onMouseLeave={() => setHoveredStory(null)}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all cursor-pointer"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <motion.img
                  src={story.image}
                  alt={story.title}
                  className="w-full h-full object-cover"
                  animate={{
                    scale: hoveredStory === story.id ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-light text-zinc-900">
                    {story.category}
                  </span>
                </div>

                {/* Read Time */}
                <div className="absolute top-4 right-4">
                  <div className="flex items-center gap-1 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-xs font-light text-white">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {story.readTime}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <motion.h3
                  className="text-2xl font-light text-zinc-900 mb-3 group-hover:text-emerald-600 transition-colors"
                  animate={{
                    x: hoveredStory === story.id ? 5 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {story.title}
                </motion.h3>
                
                <p className="text-sm font-light text-zinc-600 mb-4 line-clamp-3">
                  {story.excerpt}
                </p>

                {/* Author & Date */}
                <div className="flex items-center justify-between pt-4 border-t border-zinc-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white text-xs font-light">
                      {story.author.charAt(0)}
                    </div>
                    <span className="text-sm font-light text-zinc-700">{story.author}</span>
                  </div>
                  <span className="text-xs font-light text-zinc-500">{story.date}</span>
                </div>

                {/* Read More Button */}
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{
                    opacity: hoveredStory === story.id ? 1 : 0,
                    height: hoveredStory === story.id ? 'auto' : 0
                  }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <button className="mt-4 w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-light text-sm flex items-center justify-center gap-2 hover:shadow-lg transition-all">
                    Đọc Tiếp
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </button>
                </motion.div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Share Your Story CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-3xl p-12 text-center text-white"
        >
          <h3 className="text-3xl md:text-4xl font-light mb-4">
            Chia Sẻ Câu Chuyện Của Bạn
          </h3>
          <p className="text-lg font-light opacity-90 mb-8 max-w-2xl mx-auto">
            Bạn đã từng đến Yên Hòa? Hãy chia sẻ trải nghiệm của bạn để truyền cảm hứng cho những người khác!
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white text-emerald-600 rounded-full font-light text-lg shadow-xl hover:shadow-2xl transition-all inline-flex items-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Gửi Câu Chuyện
          </motion.button>
        </motion.div>
      </div>
    </section>
  )
}
