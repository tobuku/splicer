'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const signals = [
  { label: 'BICSI Certified Contractors' },
  { label: 'OSHA-Compliant Crews' },
  { label: 'Licensed & Insured' },
  { label: 'Nationwide Coverage' },
]

export default function TrustBar() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.trust-item', {
        opacity: 0,
        y: 12,
        stagger: 0.06,
        duration: 0.4,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: { trigger: ref.current, start: 'top 92%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref} className="border-y py-4" style={{ borderColor: 'rgba(31,27,22,0.08)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-6 sm:gap-10">
          {signals.map((s, i) => (
            <div key={i} className="trust-item flex items-center gap-2">
              <svg className="w-4 h-4 text-[#c07830] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-[#5e554a] text-sm" style={{ fontWeight: 500 }}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
