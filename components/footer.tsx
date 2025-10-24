'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export function Footer() {
  return (
    <footer className="relative bg-zinc-900 text-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-light mb-4">Bản Yên Hòa</h3>
            <p className="text-zinc-400 font-light text-sm mb-4">
              Viên ngọc thô biên giới - Nơi lưu giữ văn hóa truyền thống của người Thái
            </p>
            <p className="text-zinc-500 font-light text-xs">
              Xã Mỹ Lý, Huyện Kỳ Sơn, Tỉnh Nghệ An
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-light mb-4">Khám Phá</h4>
            <ul className="space-y-2 text-zinc-400 font-light text-sm">
              <li><a href="/#destinations" className="hover:text-white transition-colors cursor-pointer">Điểm Đến</a></li>
              <li><a href="/#experiences" className="hover:text-white transition-colors cursor-pointer">Trải Nghiệm</a></li>
            </ul>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-zinc-800 pt-8 text-center"
        >
          <p className="text-zinc-500 font-light text-sm">
            © 2024 Bản Yên Hoà Tourism. Món quà công nghệ cho cộng đồng.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}
