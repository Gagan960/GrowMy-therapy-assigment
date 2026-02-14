'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'

const blogPosts = [
  {
    slug: 'understanding-trauma',
    title: 'Understanding Trauma: Single-Incident vs. Complex Trauma',
    excerpt: 'Not all trauma is the same. Learn the difference between single-incident trauma and complex trauma patterns, and how understanding your specific experience is the first step toward healing.',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&h=400&fit=crop',
    date: 'February 5, 2026',
    category: 'Trauma Therapy',
    readTime: '8 min read',
  },
  {
    slug: 'anxiety-nervous-system',
    title: 'The Nervous System and Anxiety: Why Your Body Feels Stuck',
    excerpt: 'Anxiety isn\'t just in your head. Discover how your nervous system gets stuck in a state of high alert and how somatic techniques can help you feel genuinely safe again.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    date: 'January 28, 2026',
    category: 'Anxiety Therapy',
    readTime: '7 min read',
  },
  {
    slug: 'burnout-sustainable-living',
    title: 'Burnout and Perfectionism: Building a Sustainable Life',
    excerpt: 'For high-achievers and entrepreneurs, burnout can feel inevitable. Explore practical strategies to reconnect with your values and create a life that sustains you long-term.',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=600&h=400&fit=crop',
    date: 'January 15, 2026',
    category: 'Burnout Support',
    readTime: '10 min read',
  },
]

export function BlogGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
      {blogPosts.map((post, index) => (
        <Link href={`/blog/${post.slug}`} key={post.slug}>
          <motion.article
            className="group cursor-pointer h-full flex flex-col overflow-hidden rounded-2xl bg-white border border-sage-100 shadow-sm hover:shadow-xl transition-all duration-300"
            whileHover={{ y: -8, scale: 1.01 }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden bg-sage-50">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="flex-1 p-8 flex flex-col">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-bold tracking-wider uppercase text-sage-600 bg-sage-50 px-3 py-1 rounded-full">
                  {post.category}
                </span>
                <span className="text-xs text-olive-400 font-medium">{post.readTime}</span>
              </div>

              <h2 className="text-2xl font-serif font-bold text-olive-900 mb-4 group-hover:text-sage-700 transition-colors leading-tight">
                {post.title}
              </h2>

              <p className="text-olive-600 font-light leading-relaxed flex-1 mb-6 line-clamp-3">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between pt-6 border-t border-sage-50">
                <span className="text-sm text-olive-400 font-medium">{post.date}</span>
                <span className="text-sage-600 font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                  Read Article <span className="ml-2">→</span>
                </span>
              </div>
            </div>
          </motion.article>
        </Link>
      ))}
    </div>
  )
}
