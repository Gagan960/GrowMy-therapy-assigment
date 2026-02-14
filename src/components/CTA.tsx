'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

export function CTA() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // Handle subscription logic here
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 3000)
  }

  return (
    <section className="py-24 md:py-32 bg-sage-800 text-cream overflow-hidden relative">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-0 left-0 w-[500px] h-[500px] bg-sage-700/30 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-olive-900/40 rounded-full blur-3xl"
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.4, 0.3] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <ScrollReveal>
          <div className="text-center">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-8 text-sand-50">
              Let’s Begin Your Healing Work Together.
            </h2>

            <p className="text-xl md:text-2xl mb-6 font-light text-sage-100 max-w-2xl mx-auto leading-relaxed">
              Therapy is an act of courage and self-respect. If you’re ready to stop just surviving and start living fully, I’m here to walk that path with you.
            </p>

            <p className="text-lg mb-12 opacity-80 font-light">
              I offer a free 15-minute consultation to answer your questions and see if we’re a good match.
            </p>

            {/* Newsletter */}
            <motion.form
              onSubmit={handleSubmit}
              className="max-w-md mx-auto mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="flex flex-col sm:flex-row gap-4 p-2 bg-sage-900/50 rounded-xl border border-sage-700 backdrop-blur-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-transparent text-cream placeholder-sage-400 focus:outline-none rounded-lg"
                  required
                />
                <motion.button
                  type="submit"
                  className="px-8 py-4 bg-sand-200 text-olive-900 font-bold rounded-lg shadow-lg hover:bg-sand-100 transition-all whitespace-nowrap"
                  whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(220, 210, 190, 0.2)" }}
                  whileTap={{ scale: 0.98 }}
                >
                  Schedule Now
                </motion.button>
              </div>
              {subscribed && (
                <motion.p
                  className="text-sand-300 mt-4 font-medium"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  ✓ Thank you. We will be in touch shortly.
                </motion.p>
              )}
            </motion.form>

            {/* Contact Methods */}
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-12 border-t border-sage-700/50"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ staggerChildren: 0.1 }}
            >
              {[
                { icon: '📧', label: 'Email Me', value: 'hello@drmayareynolds.com' },
                { icon: '📞', label: 'Call Office', value: '(310) 555-0123' },
                { icon: '📍', label: 'Visit', value: 'Santa Monica, CA' },
              ].map((contact, i) => (
                <motion.div
                  key={contact.label}
                  className="group cursor-default"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{contact.icon}</div>
                  <p className="text-sm text-sage-300 mb-1">{contact.label}</p>
                  <p className="font-semibold text-sand-50">{contact.value}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
