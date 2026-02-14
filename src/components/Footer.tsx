'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: [
      { label: 'Trauma Therapy', href: '#services' },
      { label: 'Anxiety Management', href: '#services' },
      { label: 'Burnout & Perfectionism', href: '#services' },
    ],
    Resources: [
      { label: 'FAQs', href: '#about' },
      { label: 'Blog', href: '#' },
      { label: 'Contact', href: '#contact' },
    ],
    Legal: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Accessibility', href: '#' },
    ],
  }

  return (
    <footer id="contact" className="bg-olive-900 text-cream pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h3 className="text-2xl font-serif font-bold mb-4">Dr. Maya Reynolds</h3>
            <p className="text-cream/70 font-light text-sm">
              Trauma & anxiety therapist in Santa Monica, California. Creating safe spaces for healing.
            </p>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-serif font-bold mb-4 text-sand-300">Office Hours</h4>
            <ul className="text-cream/70 font-light text-sm space-y-1">
              <li>Monday - Thursday</li>
              <li>9:00 AM - 6:00 PM</li>
              <li className="mt-3">Friday</li>
              <li>9:00 AM - 3:00 PM</li>
              <li className="mt-3 text-sand-300">By appointment</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-serif font-bold mb-4 text-sand-300">Contact</h4>
            <ul className="text-cream/70 font-light text-sm space-y-2">
              <li>
                <a href="tel:+13105550123" className="hover:text-cream transition-colors">
                  (310) 555-0123
                </a>
              </li>
              <li>
                <a href="mailto:hello@drmayareynolds.com" className="hover:text-cream transition-colors break-all">
                  hello@drmayareynolds.com
                </a>
              </li>
              <li className="mt-3 text-cream/50">
                Office: 123th Street 45 W, Santa Monica, CA 90401
              </li>
              <li className="text-cream/70 mt-2">
                In-person &amp; California telehealth
              </li>
            </ul>
          </motion.div>

          {/* Services Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h4 className="font-serif font-bold mb-4 text-sand-300">Services</h4>
            <ul className="space-y-2">
              {footerLinks.Services.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-cream transition-colors font-light text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Legal & Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h4 className="font-serif font-bold mb-4 text-sand-300">Legal</h4>
            <ul className="space-y-2">
              {footerLinks.Legal.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-cream/70 hover:text-cream transition-colors font-light text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          className="h-px bg-gradient-to-r from-transparent via-sage-500 to-transparent mb-8"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.6 }}
        />

        {/* Bottom */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center text-cream/60 text-sm font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          <p>
            &copy; {currentYear} Dr. Maya Reynolds, PsyD. All rights reserved. | Therapy & Counseling in Santa Monica, California
          </p>
          <p className="mt-4 md:mt-0">
            Committed to accessible, trauma-informed mental health care.
          </p>
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          className="text-xs text-cream/40 mt-6 text-center font-light"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
        >
          This website is for informational purposes only. It does not constitute medical advice or establish a therapist-client relationship.
        </motion.p>
      </div>
    </footer>
  )
}
