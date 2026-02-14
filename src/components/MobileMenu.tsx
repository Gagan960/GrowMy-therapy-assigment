'use client'

import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

interface NavItem {
  label: string
  href: string
}

interface MobileMenuProps {
  onClose: () => void
  navItems: NavItem[]
}

export function MobileMenu({ onClose, navItems }: MobileMenuProps) {
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null)

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    // Prevent body scroll
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKey)
    firstLinkRef.current?.focus()

    return () => {
      document.body.style.overflow = 'unset'
      document.removeEventListener('keydown', handleKey)
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 top-0 left-0 w-screen h-screen z-50 md:hidden flex flex-col overflow-hidden"
      style={{ backgroundColor: '#faf7f3' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-sage-200" style={{ backgroundColor: '#faf7f3' }}>
        <span className="text-xl font-serif font-bold text-olive-900">
          Dr. Maya Reynolds
        </span>

        <button
          onClick={onClose}
          className="text-2xl text-olive-900"
          aria-label="Close menu"
        >
          ✕
        </button>
      </div>

      {/* Nav Links - No Scroll */}
      <nav className="flex flex-col items-center justify-center flex-1 gap-8 px-6 overflow-hidden" style={{ backgroundColor: '#faf7f3' }}>
        {navItems.map((item, index) => (
          <motion.a
            key={item.label}
            href={item.href}
            ref={index === 0 ? firstLinkRef : undefined}
            onClick={onClose}
            className="text-3xl font-serif font-semibold text-olive-900 hover:text-sage-600 active:text-sage-700 transition py-3 px-6 rounded-lg hover:bg-sage-50"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {item.label}
          </motion.a>
        ))}
      </nav>
    </motion.div>
  )
}
