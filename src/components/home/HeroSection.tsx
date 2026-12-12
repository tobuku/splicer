'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import gsap from 'gsap'

const STATS = [
  { value: 1400, suffix: '+', label: 'Contractors' },
  { value: 48, suffix: '', label: 'States' },
]

export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null)
  const statRefs = useRef<(HTMLSpanElement | null)[]>([])
  const [city, setCity] = useState('')
  const [category, setCategory] = useState('')
  const router = useRouter()

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const ctx = gsap.context(() => {
      if (prefersReduced) return

      gsap.from('.hero-enter', {
        opacity: 0,
        y: 16,
        stagger: 0.05,
        duration: 0.5,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
      })

      STATS.forEach((stat, i) => {
        const el = statRefs.current[i]
        if (!el) return
        const obj = { val: 0 }
        gsap.to(obj, {
          val: stat.value,
          duration: 1.6,
          ease: 'power2.out',
          delay: 0.5 + i * 0.1,
          onUpdate() {
            el.textContent = Math.round(obj.val) + stat.suffix
          },
        })
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (category) params.set('category', category)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <div ref={heroRef} className="relative overflow-hidden" style={{ background: '#161412' }}>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left column */}
          <div className="max-w-2xl">
            <p className="hero-enter text-sm text-[#8a847a] mb-6">
              1,400+ verified contractors across 48 states
            </p>

            <h1 className="hero-enter mb-6" style={{ fontWeight: 500, lineHeight: 1.06 }}>
              <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] text-[#efe9de] mb-1">
                The National Directory for
              </span>
              <span className="block text-4xl sm:text-5xl lg:text-[3.5rem] text-[#efe9de]">
                <span className="text-[#c07830]" style={{ borderBottom: '2px solid #c07830', paddingBottom: '2px' }}>Cable</span>{' '}
                Splicing Contractors
              </span>
            </h1>

            <p className="hero-enter text-lg text-[#aaa398] leading-relaxed mb-8 max-w-xl" style={{ fontWeight: 400 }}>
              Connect with vetted telecom, fiber optic, and copper cable splicing crews
              for commercial, residential, and emergency projects.
            </p>

            <p className="hero-enter text-xs text-[#8a847a] mb-2 ml-1">
              Find splice crews near you
            </p>

            <form
              onSubmit={handleSearch}
              className="hero-enter flex flex-col sm:flex-row mb-6 max-w-2xl overflow-hidden"
              style={{
                background: '#1c1a18',
                border: '1px solid rgba(239,233,222,0.08)',
                borderRadius: '10px',
              }}
            >
              <input
                type="text"
                placeholder="City or state..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="flex-1 bg-transparent px-5 py-4 text-[#efe9de] placeholder-[#8a847a] outline-none text-sm border-b sm:border-b-0 sm:border-r"
                style={{ borderColor: 'rgba(239,233,222,0.08)' }}
              />
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="bg-transparent border-0 text-[#aaa398] px-5 py-4 text-sm outline-none cursor-pointer border-b sm:border-b-0 sm:border-r min-w-[160px]"
                style={{ borderColor: 'rgba(239,233,222,0.08)' }}
              >
                <option value="">All Services</option>
                <option value="FIBER">Fiber Optic</option>
                <option value="TELECOM">Telecom</option>
                <option value="COPPER">Copper Cable</option>
              </select>
              <button
                type="submit"
                className="text-white px-8 py-4 text-sm transition-colors duration-150 whitespace-nowrap"
                style={{ background: '#c07830', fontWeight: 500 }}
              >
                Search
              </button>
            </form>

            <div className="hero-enter flex flex-wrap gap-6 mb-8">
              <Link href="/locations" className="text-[#8a847a] hover:text-[#efe9de] text-sm transition-colors duration-150">
                Browse by State &rarr;
              </Link>
            </div>

            <div className="hero-enter flex gap-12">
              {STATS.map((stat, i) => (
                <div key={stat.label}>
                  <div className="text-2xl sm:text-3xl text-[#efe9de] tabular-nums" style={{ fontWeight: 500 }}>
                    <span ref={(el) => { statRefs.current[i] = el }}>
                      0{stat.suffix}
                    </span>
                  </div>
                  <div className="text-[#8a847a] text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — photo collage */}
          <div className="hidden lg:grid grid-cols-2 gap-3">
            <div className="hero-enter col-span-2 overflow-hidden aspect-video" style={{ borderRadius: '12px' }}>
              <Image
                src="/images/fiber/IMG_5010.jpg"
                alt="Fiber splice tray with completed splices"
                width={560}
                height={315}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <div className="hero-enter overflow-hidden" style={{ borderRadius: '10px', aspectRatio: '4/3' }}>
              <Image
                src="/images/copper/IMG_0818.jpg"
                alt="Copper cable splice"
                width={280}
                height={210}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hero-enter overflow-hidden" style={{ borderRadius: '10px', aspectRatio: '4/3' }}>
              <Image
                src="/images/co/IMG_9719.JPG"
                alt="Central office system alarm panel with amber and red status indicators"
                width={280}
                height={210}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
