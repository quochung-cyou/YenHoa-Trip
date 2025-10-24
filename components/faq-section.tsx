'use client'

import { motion, useInView, AnimatePresence } from 'framer-motion'
import { useRef, useState } from 'react'

interface FAQItem {
  question: string
  answer: string
}

const faqs: FAQItem[] = [
  {
    question: 'Bản Yên Hoà nằm ở đâu?',
    answer: 'Bản Yên Hoà thuộc xã Mỹ Lý, huyện Kỳ Sơn, tỉnh Nghệ An. Đây là một bản làng nằm ở vùng cao, có cảnh quan thiên nhiên hùng vĩ với núi non trùng điệp và văn hóa dân tộc thiểu số đặc sắc.'
  },
  {
    question: 'Thời điểm nào thích hợp để du lịch Bản Yên Hoà?',
    answer: 'Thời điểm lý tưởng nhất là từ tháng 9 đến tháng 11 khi ruộng bậc thang chín vàng, hoặc từ tháng 5 đến tháng 6 khi lúa xanh mướt. Tránh mùa mưa lũ từ tháng 7 đến tháng 8 để đảm bảo an toàn khi di chuyển.'
  },
  {
    question: 'Làm thế nào để di chuyển đến Bản Yên Hoà?',
    answer: 'Từ Hà Nội, bạn có thể đi xe khách hoặc xe riêng đến thành phố Vinh (Nghệ An), sau đó tiếp tục di chuyển đến huyện Kỳ Sơn. Từ trung tâm huyện, di chuyển đến xã Mỹ Lý và Bản Yên Hoà. Đường đi khá khúc khuỷu nên nên chuẩn bị tinh thần và phương tiện phù hợp.'
  },
  {
    question: 'Có nên thuê hướng dẫn viên địa phương không?',
    answer: 'Rất nên thuê hướng dẫn viên địa phương vì họ hiểu rõ địa hình, văn hóa và có thể giúp bạn giao tiếp với người dân bản địa. Họ cũng biết những địa điểm đẹp và an toàn nhất để khám phá.'
  },
  {
    question: 'Có chỗ nghỉ nào tại Bản Yên Hoà không?',
    answer: 'Bản Yên Hoà có các homestay do người dân địa phương điều hành, mang đến trải nghiệm gần gũi với cuộc sống bản địa. Ngoài ra, bạn có thể tìm khách sạn và nhà nghỉ tại trung tâm huyện Kỳ Sơn.'
  },
  {
    question: 'Nên mang theo những gì khi đi du lịch Bản Yên Hoà?',
    answer: 'Nên mang theo: quần áo ấm (đặc biệt vào mùa đông), giày đi bộ đường dài, thuốc men cá nhân, đèn pin, pin dự phòng, tiền mặt (vì ít có ATM), và một số quà nhỏ để tặng người dân địa phương.'
  }
]

export function FAQSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  return (
    <section id="faq" className="relative py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-5xl md:text-6xl font-light tracking-tight text-zinc-900 mb-4">
            Câu Hỏi Thường Gặp
          </h2>
          <p className="text-xl text-zinc-600 font-light max-w-2xl mx-auto">
            Những thông tin hữu ích cho chuyến đi của bạn
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="border border-zinc-200 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left group"
              >
                <span className="text-lg font-light text-zinc-900 pr-8">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <svg
                    className="w-6 h-6 text-zinc-600 group-hover:text-emerald-600 transition-colors"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-8 pb-6 text-zinc-600 font-light leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Animated bottom border */}
              <motion.div
                className="h-0.5 bg-emerald-500"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: openIndex === index ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                style={{ transformOrigin: 'left' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
