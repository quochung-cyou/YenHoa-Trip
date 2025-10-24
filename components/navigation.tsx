'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useEffect, useState } from 'react'
import Link from 'next/link'

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 100], [0, 1])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="group cursor-pointer"
          >
            <h1 className={`text-2xl font-bold tracking-tight transition-colors duration-300 ${
              isScrolled ? 'text-zinc-900' : 'text-white'
            } group-hover:text-emerald-600`}>
              Bản Yên Hòa
            </h1>
          </motion.div>
        </Link>

        {/* Navigation Links */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="hidden md:flex items-center gap-1"
        >
          <NavLink href="/#destinations" isScrolled={isScrolled}>
            Điểm Đến
          </NavLink>
          <NavLink href="/#experiences" isScrolled={isScrolled}>
            Trải Nghiệm
          </NavLink>
          
          {/* CTA Button */}
          <motion.a
            href="#footer"
            className={`ml-4 px-5 py-2 rounded-full font-medium transition-all duration-300 ${
              isScrolled
                ? 'bg-zinc-900 text-white hover:bg-emerald-600'
                : 'bg-white text-zinc-900 hover:bg-emerald-600 hover:text-white'
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Liên Hệ
          </motion.a>
        </motion.div>
      </div>
    </motion.nav>
  )
}

function NavLink({ href, isScrolled, children }: { href: string; isScrolled: boolean; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 relative group ${
        isScrolled
          ? 'text-zinc-600 hover:text-zinc-900'
          : 'text-white/90 hover:text-white'
      }`}
    >
      {children}
      <span className={`absolute bottom-0 left-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full`} />
    </a>
  )
}
