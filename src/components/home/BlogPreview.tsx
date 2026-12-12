'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const posts = [
  {
    slug: 'fiber-optic-splicing-cost',
    category: 'Fiber Optic',
    title: 'Fiber Optic Splicing Cost Per Splice (2025 Guide)',
    excerpt:
      'Fusion splicing typically runs $50\u2013$150 per splice point depending on fiber type, access difficulty, and contractor. Here is what drives the cost.',
    readTime: '6 min read',
  },
  {
    slug: 'how-to-choose-cable-splicing-contractor',
    category: 'Telecom',
    title: 'How to Choose a Cable Splicing Contractor',
    excerpt:
      'Certifications, equipment, and local experience matter. This guide walks you through what to verify before hiring a splice crew for your project.',
    readTime: '8 min read',
  },
  {
    slug: 'copper-vs-fiber-cable-repair',
    category: 'Copper',
    title: 'Copper vs Fiber Cable Repair: Key Differences',
    excerpt:
      'Copper and fiber require completely different tooling, techniques, and technician skill sets. Understanding the difference saves time and money.',
    readTime: '5 min read',
  },
]

export default function BlogPreview() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-heading', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: { trigger: ref.current, start: 'top 92%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="blog-heading flex items-center justify-between mb-12">
        <div>
          <h2 className="text-3xl text-[#1f1b16] mb-2" style={{ fontWeight: 500 }}>Cable splicing resources</h2>
          <p className="text-[#5e554a]">Industry knowledge for contractors and project owners.</p>
        </div>
        <Link
          href="/blog"
          className="text-[#8b5a21] hover:text-[#c07830] text-sm transition-colors duration-150 hidden sm:block"
          style={{ fontWeight: 500 }}
        >
          All articles &rarr;
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="blog-card group bg-white rounded-xl p-6 flex flex-col transition-colors duration-150"
            style={{ border: '1px solid rgba(31,27,22,0.08)' }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(31,27,22,0.16)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(31,27,22,0.08)'
            }}
          >
            <span className="text-xs text-[#7b7266] mb-4">
              {post.category}
            </span>
            <h3 className="text-[#1f1b16] text-lg leading-snug mb-3 group-hover:text-[#8b5a21] transition-colors duration-150 flex-1" style={{ fontWeight: 500 }}>
              {post.title}
            </h3>
            <p className="text-[#5e554a] text-sm leading-relaxed mb-5">{post.excerpt}</p>
            <div className="text-[#7b7266] text-xs">{post.readTime}</div>
          </Link>
        ))}
      </div>
    </section>
  )
}
