'use client'

import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-cream overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Image */}
          <ScrollReveal delay={0.05}>
            <motion.div className="order-2 md:order-1 flex items-center justify-center">
              <div className="relative w-full h-[420px] md:h-[620px] rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-sage-100 to-sand-50">
                <Image src="/Dr. Maya Reynolds.png" alt="Dr. Maya Reynolds" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-sage-900/20 to-transparent mix-blend-multiply" />
              </div>
            </motion.div>
          </ScrollReveal>

          {/* Right: Content */}
          <ScrollReveal delay={0.2}>
            <motion.div className="order-1 md:order-2 text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold leading-tight text-olive-900 mb-6">
                Trauma & Anxiety Therapist in Santa Monica, CA
              </h1>

              <p className="text-lg md:text-xl text-olive-700 mb-6 leading-relaxed font-light max-w-2xl">
                For high-achievers who feel functional on the outside but exhausted on the inside.
                If you’re stuck in overthinking, constant worry, or the lingering effects of the past,
                you don’t have to carry it alone.
              </p>

              <p className="text-base md:text-lg text-olive-600 mb-8 font-light max-w-2xl leading-relaxed">
                I offer a warm, grounded space where we can untangle the pressure, regulate your nervous system,
                and help you find genuine calm—not just the appearance of it.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <motion.a
                  href="#contact"
                  className="px-8 py-3 bg-sage-600 text-cream font-medium rounded-lg shadow-md hover:bg-sage-700 transition-all text-center"
                  whileHover={{ scale: 1.02, translateY: -2, boxShadow: "0 10px 20px -10px rgba(86, 139, 102, 0.5)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Schedule a Free Consultation
                </motion.a>

                <motion.a
                  href="#about"
                  className="px-8 py-3 border-2 border-olive-600 text-olive-600 font-medium rounded-lg hover:bg-olive-50 transition-all text-center"
                  whileHover={{ scale: 1.02, translateY: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Learn More About My Approach
                </motion.a>
              </div>

              <motion.div className="mt-12 grid grid-cols-2 gap-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }}>
                <div>
                  <p className="text-3xl font-serif font-bold text-sage-600">10+</p>
                  <p className="text-sm text-olive-600">Years in Practice</p>
                </div>
                <div>
                  <p className="text-3xl font-serif font-bold text-sage-600">500+</p>
                  <p className="text-sm text-olive-600">Lives Supported</p>
                </div>
              </motion.div>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
