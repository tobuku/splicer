'use client'
import { useEffect, useRef } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const categories = [
  {
    title: 'Telecom Cable Splicing',
    href: '/telecom-cable-splicing',
    photo: '/images/co/IMG_9719.JPG',
    photoAlt: 'Central office system alarm panel',
    description:
      'Certified technicians for telecommunications infrastructure splicing, backbone connections, and network buildouts.',
    services: ['OSP Plant Splicing', 'Central Office Connections', 'DSLAM / FTTX Splicing', 'Splicing Vault Work'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="2" y="7" width="20" height="10" rx="2" />
        <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M12 12v3M8 12h8" />
      </svg>
    ),
  },
  {
    title: 'Fiber Optic Splicing',
    href: '/fiber-optic-splicing',
    photo: '/images/co/IMG_9702.JPG',
    photoAlt: 'Telecom circuit board with precision fiber electronics',
    description:
      'Precision fusion and mechanical splicing for single-mode, multi-mode, and ribbon fiber deployments.',
    services: ['Fusion Splicing', 'Mechanical Splicing', 'OTDR Testing', 'Ribbon Fiber Splicing'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M12 8v4l3 3M2 12h4M18 12h4M12 2v4M12 18v4" />
      </svg>
    ),
  },
  {
    title: 'Copper Cable Splicing',
    href: '/copper-cable-splicing',
    photo: '/images/co/IMG_9723.JPG',
    photoAlt: 'Twisted copper pairs with standard telco color code',
    description:
      'Underground and aerial copper cable splicing for telephone, DSL, and low-voltage infrastructure.',
    services: ['Telephone Line Splicing', 'Underground Copper Repair', 'Buried Cable Splicing', 'Pedestal Work'],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M4 12h16M4 6l4 6-4 6M20 6l-4 6 4 6" />
      </svg>
    ),
  },
]

export default function CategoryGrid() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.cat-card', {
        opacity: 0,
        y: 16,
        stagger: 0.06,
        duration: 0.5,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: { trigger: ref.current, start: 'top 88%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <div className="border-l-2 border-[#c07830] pl-4">
          <h2 className="text-3xl sm:text-4xl text-[#1f1b16] mb-2" style={{ fontWeight: 500 }}>
            Splicing services by category
          </h2>
          <p className="text-[#5e554a] text-lg max-w-2xl">
            Find contractors specialized in your specific cabling infrastructure and project requirements.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {categories.map((cat) => (
          <Link
            key={cat.href}
            href={cat.href}
            className="cat-card group bg-white rounded-xl p-6 overflow-hidden transition-colors duration-150"
            style={{ border: '1px solid rgba(31,27,22,0.08)' }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(31,27,22,0.16)'
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.borderColor = 'rgba(31,27,22,0.08)'
            }}
          >
            <div className="rounded-lg overflow-hidden aspect-video mb-4 -mx-1">
              <Image
                src={cat.photo}
                alt={cat.photoAlt}
                width={360}
                height={200}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-[#7b7266] mb-4">{cat.icon}</div>

            <h3 className="text-lg text-[#1f1b16] mb-3 group-hover:text-[#8b5a21] transition-colors duration-150" style={{ fontWeight: 500 }}>
              {cat.title}
            </h3>

            <p className="text-[#5e554a] text-sm leading-relaxed mb-5">{cat.description}</p>

            <ul className="space-y-2 mb-5">
              {cat.services.map((s) => (
                <li key={s} className="flex items-center gap-2 text-[#5e554a] text-sm">
                  <span className="text-[#7b7266] text-base leading-none select-none" aria-hidden="true">&#x203A;</span>
                  {s}
                </li>
              ))}
            </ul>

            <div className="text-[#8b5a21] text-sm flex items-center gap-1 group-hover:gap-2 transition-all duration-150" style={{ fontWeight: 500 }}>
              Browse contractors
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
