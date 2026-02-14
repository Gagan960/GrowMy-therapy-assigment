import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ContactForm } from '@/components/ContactForm'
import Link from 'next/link'

export const metadata = {
  title: 'Contact | Dr. Maya Reynolds - Trauma & Anxiety Therapy',
  description: 'Get in touch to schedule a consultation or ask questions about therapy.',
}

export default function ContactPage() {
  return (
    <main className="w-full overflow-x-hidden scroll-smooth">
      <Header />

      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-sage-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-olive-900 mb-4">
            Get in Touch
          </h1>
          <p className="text-lg text-olive-600 max-w-2xl mx-auto">
            Ready to start your journey toward healing? Let's connect and explore whether my approach is right for you.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-olive-900 mb-8">
                Contact Information
              </h2>

              <div className="space-y-8">
                {/* Address */}
                <div>
                  <h3 className="text-lg font-semibold text-olive-900 mb-2">Office Address</h3>
                  <p className="text-olive-700 leading-relaxed">
                    123th Street 45 W<br />
                    Santa Monica, CA 90401
                  </p>
                </div>

                {/* Session Options */}
                <div>
                  <h3 className="text-lg font-semibold text-olive-900 mb-4">Session Options</h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-sage-50 rounded-lg border border-sage-200">
                      <h4 className="font-semibold text-olive-900 mb-1">In-Person</h4>
                      <p className="text-sm text-olive-700">
                        Santa Monica office with easy parking and a calm, private setting.
                      </p>
                    </div>
                    <div className="p-4 bg-sage-50 rounded-lg border border-sage-200">
                      <h4 className="font-semibold text-olive-900 mb-1">Telehealth</h4>
                      <p className="text-sm text-olive-700">
                        Secure video sessions available throughout California.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Availability */}
                <div>
                  <h3 className="text-lg font-semibold text-olive-900 mb-2">Availability</h3>
                  <p className="text-olive-700">
                    I offer flexible scheduling including evening appointments to accommodate busy schedules.
                  </p>
                </div>

                {/* Next Step */}
                <div className="p-6 bg-olive-900 text-cream rounded-lg">
                  <h3 className="text-lg font-semibold mb-2">What Happens Next?</h3>
                  <p className="text-sm leading-relaxed">
                    After you submit your message, I'll review it and reach out within 1-2 business days to discuss your needs and schedule an initial consultation.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-olive-900 mb-8">
                Send a Message
              </h2>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Link */}
      <section className="py-12 bg-sage-50 border-t border-sage-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-olive-700 mb-4">
            Have questions about therapy or my approach?
          </p>
          <Link href="/#about" className="text-sage-600 font-semibold hover:underline">
            See Common Questions in the About Section →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
