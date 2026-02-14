'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

interface Service {
  title: string
  description: string
  icon: string
}

const services: Service[] = [
  {
    title: 'Trauma Therapy',
    description:
      'Trauma isn’t just about what happened; it’s about how your body remembers it. Whether it’s single-incident trauma or complex patterns from childhood, we’ll work slowly to help your nervous system step down from fight, flight, or freeze. My goal is safety and stabilization first, so you can feel regulated in your daily life.',
    icon: '🌊',
  },
  {
    title: 'Anxiety & Panic',
    description:
      'High-functioning anxiety often looks like success but feels like exhausting hypervigilance. If you’re always bracing for the other shoe to drop, we’ll use somatic tools and CBT to quiet the biological alarm bells. You can learn to trust your body’s signals without being overwhelmed by them.',
    icon: '🧘',
  },
  {
    title: 'Burnout & Perfectionism',
    description:
      'For high-achievers, rest can feel dangerous. If you’ve been running on adrenaline and coffee, pushing through despite exhaustion, we’ll help you reconnect with your own needs. You don’t have to earn your rest. Let’s find a sustainable way to live and work that doesn’t require abandoning yourself.',
    icon: '💚',
  },
]

export function Services() {
  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive-900 mb-6">
              My Specialties
            </h2>
            <p className="text-lg text-olive-600 max-w-2xl mx-auto font-light leading-relaxed">
              I work with adults using evidence-based and somatic approaches tailored to help you feel safe in your body and mind.
            </p>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.15}>
              <motion.div
                className="text-center p-8 rounded-2xl transition-colors hover:bg-sage-50/50"
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Circular Icon Container */}
                <motion.div
                  className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-sage-100 to-sand-50 flex items-center justify-center shadow-lg"
                  whileHover={{ scale: 1.1, rotate: 5, boxShadow: "0 10px 25px -5px rgba(86, 139, 102, 0.3)" }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-5xl border-none">{service.icon}</span>
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-serif font-bold text-olive-900 mb-4">
                  {service.title}
                </h3>
                <p className="text-olive-600 leading-relaxed font-light mb-6">
                  {service.description}
                </p>

                {/* Accent Line */}
                <motion.div
                  className="h-1 w-12 bg-sage-500 mx-auto mt-auto rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: 48 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.5}>
          <div className="text-center mt-16 md:mt-24">
            <p className="text-olive-600 mb-6">
              Each approach is combined with <span className="font-semibold">mindfulness and body-based work</span> to create lasting change.
            </p>
            <motion.a
              href="#office"
              className="inline-block px-8 py-3 border-2 border-sage-600 text-sage-600 font-medium rounded-lg hover:bg-sage-50 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              Learn About My Approach  →
            </motion.a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
