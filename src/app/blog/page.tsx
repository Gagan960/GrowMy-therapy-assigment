import React from 'react'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Link from 'next/link'
import Image from 'next/image'
import { BlogGrid } from '@/components/BlogGrid'

export const metadata = {
  title: 'Blog | Dr. Maya Reynolds - Trauma & Anxiety Therapy',
  description: 'Read insights and resources about trauma, anxiety, burnout, and sustainable living from Dr. Maya Reynolds.',
}

export default function BlogPage() {
  return (
    <main className="w-full overflow-x-hidden scroll-smooth">
      <Header />

      {/* Hero Section */}
      <section className="py-24 md:py-32 bg-sage-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-olive-900 mb-6">
            Insights & Resources
          </h1>
          <p className="text-lg text-olive-600 max-w-2xl mx-auto font-light leading-relaxed">
            Explorations on trauma, anxiety, nervous system regulation, and the path to reclaiming your life.
          </p>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-20 md:py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <BlogGrid />
        </div>
      </section>

      <Footer />
    </main>
  )
}
