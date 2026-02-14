'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { ScrollReveal } from './ScrollReveal'

export function About() {
  const credentials = [
    'PsyD, Licensed Clinical Psychologist',
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-sage-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          {/* Left: About Text */}
          <ScrollReveal>
            <div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-olive-900 mb-8">
                About Dr. Maya Reynolds
              </h2>

              <div className="space-y-6 text-lg text-olive-700 font-light leading-relaxed">
                <p>
                  I’m a licensed clinical psychologist based in Santa Monica, California. I work with adults who are high-achieving and self-aware, but inwardly feel like they are barely holding it together.
                </p>

                <p>
                  You might look fine to everyone else, but inside, you’re struggling with constant worry, tension, or a sense that you’re always bracing for impact.
                </p>

                <p>
                  My approach is warm, active, and human. We won’t just talk in circles. I integrate <strong>Cognitive Behavioral Therapy (CBT)</strong>, <strong>EMDR</strong>, and <strong>body-based techniques</strong> to help you understand not just <em>why</em> you feel this way, but <em>how</em> to feel different physically and emotionally.
                </p>

                <p>
                  Trauma work is paced carefully here. We prioritize safety and stabilization so you can feel more regulated in your daily life—not just during our sessions.
                </p>
              </div>

              {/* Credentials */}
              <motion.div className="mt-12">
                <h3 className="text-lg font-serif font-bold text-olive-900 mb-4">
                  Credentials & Training
                </h3>
                <ul className="space-y-3">
                  {credentials.map((credential, index) => (
                    <motion.li
                      key={credential}
                      className="flex items-center text-olive-600"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <span className="w-2 h-2 rounded-full bg-sage-500 mr-4" />
                      {credential}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </ScrollReveal>

          {/* Right: Philosophy */}
          <ScrollReveal delay={0.2}>
            <div className="space-y-8 sticky top-32">
              {/* Philosophy Box */}
              <motion.div
                className="p-10 bg-white rounded-3xl shadow-xl border border-sage-100"
                whileHover={{ scale: 1.01, boxShadow: '0 25px 50px -12px rgba(86, 139, 102, 0.15)' }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-2xl font-serif font-bold text-olive-900 mb-6">
                  My Philosophy
                </h3>
                <p className="text-olive-700 leading-relaxed font-light text-lg">
                  Therapy works best when you feel respected and understood, not analyzed. My goal isn’t to "fix" you, but to help you develop the insight and resilience to navigate life with more ease. We build a relationship where you can be fully honest without judgment.
                </p>
              </motion.div>

              {/* Values */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Warm', emoji: '💛' },
                  { label: 'Collaborative', emoji: '🤝' },
                  { label: 'Trauma-Informed', emoji: '🌱' },
                  { label: 'Grounded', emoji: '🌊' },
                ].map((value) => (
                  <motion.div
                    key={value.label}
                    className="p-6 bg-white rounded-2xl text-center border border-sage-100 shadow-sm"
                    whileHover={{ scale: 1.05, y: -4, boxShadow: "0 10px 20px -5px rgba(0,0,0,0.05)" }}
                  >
                    <div className="text-3xl mb-3">{value.emoji}</div>
                    <p className="font-medium text-olive-900">{value.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* FAQs Section */}
        <ScrollReveal delay={0.3}>
          <div className="mt-24 md:mt-32 max-w-5xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-olive-900 text-center mb-16">
              Common Questions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {[
                {
                  q: 'Is therapy really going to help?',
                  a: 'It’s normal to be skeptical, especially if you’ve felt this way for a long time. Therapy isn’t magic, but it is a proven way to rewire how your brain and body respond to stress. If you’re willing to show up and do the work, change is absolutely possible.',
                },
                {
                  q: 'What if I don’t have "big T" trauma?',
                  a: 'You don’t need a catastrophic event to benefit from trauma-informed therapy. Chronic stress, emotional neglect, or a nervous system that constantly feels on edge are all valid reasons to seek support. Your experience matters.',
                },
                {
                  q: 'Do you work with high-functioning people?',
                  a: 'Yes, almost exclusively. Most of my clients are successful on paper but suffering in private. We’ll use your strengths—your intelligence and drive—to help you heal, rather than just cope.',
                },
                {
                  q: 'How does telehealth work?',
                  a: 'It’s simple, secure, and just as effective as in-person for most people. You get to be in your own comfortable space, which often helps with opening up. I use a HIPAA-compliant video platform.',
                },
              ].map((faq, index) => (
                <motion.div
                  key={faq.q}
                  className="p-8 bg-white rounded-2xl border border-sage-100 shadow-sm hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <h4 className="text-lg font-serif font-bold text-olive-900 mb-4">
                    {faq.q}
                  </h4>
                  <p className="text-olive-700 font-light leading-relaxed">
                    {faq.a}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
