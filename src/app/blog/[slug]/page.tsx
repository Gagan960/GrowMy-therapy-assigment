'use client'

import React, { use } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { motion } from 'framer-motion'

// Blog post content - in a real app, this would come from a database or CMS
const blogContent = {
  'understanding-trauma': {
    title: 'Understanding Trauma: Single-Incident vs. Complex Trauma',
    date: 'February 5, 2026',
    category: 'Trauma Therapy',
    readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=900&h=500&fit=crop',
    content: `
      <h2>What is Trauma?</h2>
      <p>Trauma is more than just a difficult experience. It is an event or series of events that overwhelm our nervous system's capacity to cope, leaving us with lingering effects that shape how we feel, think, and respond to the world.</p>

      <h2>Single-Incident Trauma</h2>
      <p>Single-incident trauma refers to a specific, identifiable event—an accident, assault, loss, or medical crisis. While profoundly impactful, these traumas have a defined beginning and end. The nervous system registers it as a discrete threat.</p>
      <p>Examples include:</p>
      <ul>
        <li>A car accident</li>
        <li>A sudden loss</li>
        <li>An assault or attack</li>
        <li>A medical emergency</li>
      </ul>

      <h2>Complex Trauma</h2>
      <p>Complex trauma (also called "Complex PTSD" or C-PTSD) develops from prolonged or repeated exposure to traumatic events, often interpersonal in nature. This might include chronic abuse, neglect, repeated loss, or long-term chronic stress.</p>
      <p>Complex trauma often affects:</p>
      <ul>
        <li>How you regulate emotions</li>
        <li>Your sense of self and worth</li>
        <li>Your ability to trust others</li>
        <li>Your nervous system's baseline state</li>
      </ul>

      <h2>The Role of Your Nervous System</h2>
      <p>Whether your trauma is single-incident or complex, your nervous system is central to the experience. Trauma doesn't just affect your thoughts—it leaves your nervous system stuck in a protective state.</p>
      <p>In therapy, we work to help your nervous system understand that the threat has passed, allowing you to move from a state of hypervigilance or numbness into genuine safety and presence.</p>

      <h2>A Path Forward</h2>
      <p>Both types of trauma are treatable. The key is approaching your experience with safety, pacing, and evidence-based techniques like EMDR and somatic work that help your nervous system process and integrate what happened.</p>
      <p>Healing is possible, and you don't have to do it alone.</p>
    `,
  },
  'anxiety-nervous-system': {
    title: 'The Nervous System and Anxiety: Why Your Body Feels Stuck',
    date: 'January 28, 2026',
    category: 'Anxiety Therapy',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=900&h=500&fit=crop',
    content: `
      <h2>Anxiety Is Not Just Worry</h2>
      <p>Anxiety is a meaningful signal from your nervous system, yet it often feels disproportionate to the actual threat. This disconnect creates confusion: "Why am I so anxious when objectively, things are okay?"</p>
      <p>The answer lies in how your nervous system works.</p>

      <h2>The Nervous System's Job</h2>
      <p>Your nervous system's primary job is to keep you safe. It scans the environment for threats and shifts your body into protective states when it detects danger. This is evolutionarily brilliant when the threat is real—like a predator. But in modern life, the threats are often psychological, ambiguous, or imagined.</p>

      <h2>When Your System Gets Stuck</h2>
      <p>For many people with anxiety, the nervous system has learned to interpret ordinary situations as dangerous. A work presentation feels like a threat. Social interaction feels risky. Your body holds tension, your breathing becomes shallow, and your mind races with worst-case scenarios.</p>
      <p>This isn't weakness. It's a nervous system operating from a protective place.</p>

      <h2>How Therapy Helps</h2>
      <p>CBT helps you examine and gently challenge unhelpful thought patterns. But we also need to communicate with your body, not just your mind. Somatic techniques like grounding, breathing work, and body-awareness practices help your nervous system learn that safety is available here, now.</p>
      <p>EMDR and mindfulness-based approaches help process the experiences that taught your nervous system to be hypervigilant.</p>

      <h2>What You'll Experience</h2>
      <p>As your nervous system begins to trust that you're safe, you'll notice:</p>
      <ul>
        <li>Less constant worry</li>
        <li>Easier breathing and fewer physical symptoms</li>
        <li>Better sleep</li>
        <li>More presence and enjoyment in daily life</li>
        <li>Genuine confidence, not forced positivity</li>
      </ul>
    `,
  },
  'burnout-sustainable-living': {
    title: 'Burnout and Perfectionism: Building a Sustainable Life',
    date: 'January 15, 2026',
    category: 'Burnout Support',
    readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=900&h=500&fit=crop',
    content: `
      <h2>Burnout Is Not About Work Ethic</h2>
      <p>Burnout develops when high-achievers push beyond their sustainable limits for so long that they become disconnected from their own needs, values, and sense of self. It's not a failure of strength—it's a signal that something has to change.</p>

      <h2>Who Is Vulnerable?</h2>
      <p>Entrepreneurs, creatives, healthcare professionals, and other high-achieving individuals are particularly vulnerable to burnout because they:</p>
      <ul>
        <li>Have perfectionist tendencies</li>
        <li>Care deeply about their work and impact</li>
        <li>Struggle to set boundaries</li>
        <li>Define themselves through productivity</li>
        <li>Delay addressing fatigue until crisis hits</li>
      </ul>

      <h2>What Does Burnout Feel Like?</h2>
      <p>Burnout isn't just tiredness. It's:</p>
      <ul>
        <li>Emotional exhaustion and numbness</li>
        <li>Loss of motivation and meaning</li>
        <li>Cynicism about work you used to care about</li>
        <li>Physical symptoms: chronic fatigue, tension, sleep disruption</li>
        <li>A sense of disconnection from yourself</li>
      </ul>

      <h2>The Role of Perfectionism</h2>
      <p>Perfectionism drives high achievement, but it also drives burnout. When your self-worth is tied to productivity and flawless performance, there's no sustainable "enough." You're always pushing harder, doing more, chasing an unreachable standard.</p>

      <h2>Therapy as a Turning Point</h2>
      <p>In therapy, we explore:</p>
      <ul>
        <li>Where your perfectionism comes from</li>
        <li>What values are truly yours (vs. internalized "shoulds")</li>
        <li>How to rebuild a relationship with rest and pleasure</li>
        <li>Sustainable ways to work and live</li>
        <li>How to reconnect with yourself beyond achievement</li>
      </ul>

      <h2>Rebuilding Means Slowing Down</h2>
      <p>Recovery from burnout requires more than a vacation. It requires a genuine shift in how you approach work, rest, and self-care. It means reconsidering what success actually means to you.</p>
      <p>This is work worth doing. On the other side is a life that feels genuinely sustainable—where you're still achieving, but in a way that preserves your wellbeing and aligns with your authentic values.</p>
    `,
  },
}

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const post = blogContent[slug as keyof typeof blogContent]

  if (!post) {
    return (
      <main className="w-full overflow-x-hidden">
        <Header />
        <section className="py-32 text-center">
          <h1 className="text-3xl font-serif font-bold text-olive-900 mb-4">Post Not Found</h1>
          <Link href="/blog" className="text-sage-600 hover:underline">
            Back to Blog
          </Link>
        </section>
        <Footer />
      </main>
    )
  }

  return (
    <main className="w-full overflow-x-hidden">
      <Header />

      {/* Hero with Image */}
      <section className="relative h-96 md:h-[500px] overflow-hidden bg-gray-200">
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
      </section>

      {/* Article Content */}
      <article className="py-16 md:py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            className="mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs font-semibold text-sage-600 bg-sage-50 px-3 py-1 rounded-full">
                {post.category}
              </span>
              <span className="text-xs text-olive-500">{post.readTime}</span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-olive-900 mb-4">
              {post.title}
            </h1>

            <p className="text-olive-500 text-sm">{post.date}</p>
          </motion.div>

          {/* Article Body */}
          <motion.div
            className="prose prose-lg max-w-none text-olive-700 font-light leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />

          {/* Bottom CTA */}
          <motion.div
            className="mt-20 pt-10 border-t-2 border-sage-200"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <p className="text-olive-700 mb-6">
              If you're struggling with anxiety,  trauma, or burnout, I'm here to help.
            </p>
            <Link href="/#contact">
              <motion.button
                className="px-8 py-3 bg-sage-600 text-cream font-medium rounded-lg hover:bg-sage-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.98 }}
              >
                Schedule a Consultation
              </motion.button>
            </Link>
          </motion.div>

          {/* Back to Blog */}
          <motion.div
            className="mt-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
          >
            <Link href="/blog" className="text-sage-600 hover:text-sage-700 font-medium">
              ← Back to Blog
            </Link>
          </motion.div>
        </div>
      </article>

      <Footer />
    </main>
  )
}
