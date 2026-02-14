'use client'
import React from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

export function OurOffice() {
  const officeHighlights = [
    {
      icon: '☀️',
      title: 'Natural Light & Warmth',
      description: 'A calm, welcoming space filled with natural light designed to help you feel at ease.',
    },
    {
      icon: '🔒',
      title: 'Complete Privacy',
      description: 'Dedicated therapy rooms with soundproofing so you can speak freely and confidentially.',
    },
    {
      icon: '🌳',
      title: 'Peaceful Setting',
      description: 'Located in a quiet Santa Monica area with easy parking and a tranquil atmosphere.',
    },
  ]

  return (
    <section id="office" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive-900 mb-6">
              A Calm Space in Santa Monica
            </h2>
            <p className="text-lg text-olive-600 max-w-2xl mx-auto font-light leading-relaxed">
              Based in Santa Monica, California, my office is a quiet, private space designed to feel grounding.
              Whether we meet in person or virtually, our time together is a dedicated pause from the noise of the world.
            </p>
            <p className="text-sm font-medium text-olive-500 mt-6 tracking-wide uppercase">
              123th Street 45 W, Santa Monica, CA 90401
            </p>
          </div>
        </ScrollReveal>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center mb-20 md:mb-28">
          {/* Left: Image Gallery */}
          <ScrollReveal delay={0.1}>
            <div className="space-y-6">
              {/* Main Image */}
              <motion.div
                className="relative h-64 sm:h-80 md:h-[400px] rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.5 }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                <Image
                  src="/office2.jpeg"
                  alt="Dr. Maya Reynolds Therapy Office"
                  fill
                  className="object-cover"
                />
              </motion.div>

              {/* Secondary Images */}
              <div className="grid grid-cols-2 gap-4 md:gap-6">
                <motion.div className="relative h-32 sm:h-40 md:h-48 rounded-2xl overflow-hidden shadow-lg bg-sand-100" whileHover={{ scale: 1.03, y: -2 }}>
                  <Image src="/office2.jpeg" alt="Therapy Office Detail 1" fill className="object-cover" />
                </motion.div>
                <motion.div className="relative h-32 sm:h-40 md:h-48 rounded-2xl overflow-hidden shadow-lg bg-sand-100" whileHover={{ scale: 1.03, y: -2 }}>
                  <Image src="/office1.jpeg" alt="Therapy Office Detail 2" fill className="object-cover" />
                </motion.div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Description */}
          <ScrollReveal delay={0.2}>
            <div>
              <h3 className="text-3xl font-serif font-bold text-olive-900 mb-8">
                Your Safe Haven
              </h3>

              <p className="text-lg text-olive-700 font-light leading-relaxed mb-8">
                The environment we do this work in matters. My office is filled with natural light, comfortable seating, and a stillness that invites you to exhale. It’s not just a room; it’s a container for your healing.
              </p>

              <p className="text-lg text-olive-700 font-light leading-relaxed mb-10">
                Clients often say that walking through the door feels like a physical shift—a place where they can finally put down the weight they’ve been carrying.
              </p>

              {/* Highlights */}
              <div className="space-y-6">
                {officeHighlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.title}
                    className="flex gap-4 items-start"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="text-3xl flex-shrink-0 bg-sage-50 w-12 h-12 flex items-center justify-center rounded-full mr-2">{highlight.icon}</div>
                    <div>
                      <h4 className="font-serif font-bold text-lg text-olive-900 mb-1">
                        {highlight.title}
                      </h4>
                      <p className="text-olive-600 font-light text-sm leading-relaxed">
                        {highlight.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Session Options */}
              <motion.div
                className="mt-12 p-8 bg-sage-50/80 rounded-2xl border border-sage-100"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
              >
                <h4 className="font-serif font-bold text-lg text-olive-900 mb-4">
                  Flexible Session Options
                </h4>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-sage-500"></span>
                    <div>
                      <p className="font-medium text-olive-900">In-Person in Santa Monica</p>
                      <p className="text-olive-600 font-light text-sm">Quiet, confidential office with easy parking.</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-olive-400"></span>
                    <div>
                      <p className="font-medium text-olive-900">Secure Telehealth</p>
                      <p className="text-olive-600 font-light text-sm">Available for clients located anywhere in California.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </ScrollReveal>
        </div>

        {/* CTA Banner */}
        <ScrollReveal delay={0.3}>
          <motion.div
            className="p-10 md:p-16 bg-gradient-to-r from-sage-700 to-olive-700 rounded-3xl text-center text-cream relative overflow-hidden"
            whileHover={{ scale: 1.01 }}
          >
            <div className="relative z-10">
              <h3 className="text-3xl md:text-4xl font-serif font-bold mb-6">
                Ready to Begin?
              </h3>
              <p className="mb-10 max-w-2xl mx-auto font-light text-lg opacity-90 leading-relaxed">
                You don't have to keep white-knuckling through life. Let's talk about what support looks like for you.
              </p>
              <motion.a
                href="#contact"
                className="inline-block px-10 py-4 bg-cream text-olive-900 font-bold rounded-xl shadow-lg hover:bg-white transition-all transform"
                whileHover={{ scale: 1.05, translateY: -2, boxShadow: "0 10px 20px rgba(0,0,0,0.2)" }}
                whileTap={{ scale: 0.98 }}
              >
                Book Your Free Consultation
              </motion.a>
            </div>

            {/* Decorative background circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white opacity-5 rounded-full translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
          </motion.div>
        </ScrollReveal>
      </div>
    </section>
  )
}
