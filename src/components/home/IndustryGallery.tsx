'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const photos = [
  { src: '/images/co/IMG_9719.JPG', alt: 'Central office system alarm panel with status indicators' },
  { src: '/images/co/photo-22121_singular_display_fullPicture.jpg', alt: 'Central office cable vault aisle with distribution frames' },
  { src: '/images/co/IMG_9691.JPG', alt: 'ADTRAN HTU-C telecom cards with active LEDs in equipment rack' },
  { src: '/images/co/photo-22192_singular_display_fullPicture.jpeg', alt: 'Cross-connect frame with colorful jumper wires' },
  { src: '/images/co/IMG_9712.JPG', alt: 'Nortel DMS-100 digital switching system front panel' },
  { src: '/images/co/od_photo-22175_singular_display_fullPicture.jpeg', alt: 'Main distribution frame with hundreds of copper pairs' },
  { src: '/images/co/IMG_9717.JPG', alt: 'Digicept recorded announcement system with LED displays' },
  { src: '/images/co/IMG_9723.JPG', alt: 'Twisted copper pairs with standard telco color code' },
  { src: '/images/co/IMG_9699.JPG', alt: 'Tellabs DDB termination panels in equipment bay' },
  { src: '/images/co/od_photo-22145_singular_display_fullPicture.jpeg', alt: 'Protector frame with color-coded terminals' },
]

export default function IndustryGallery() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.ig-heading', {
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
    <section ref={ref} className="py-16" style={{ background: '#161412' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ig-heading mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl text-[#efe9de] mb-2" style={{ fontWeight: 500 }}>
            Built for the industry
          </h2>
          <p className="text-[#8a847a] text-sm max-w-xl mx-auto">
            From central offices to cable vaults &mdash; the directory built by people who know what a 66-block looks like.
          </p>
        </div>
      </div>
      <div className="overflow-hidden">
        <div className="flex gap-3 animate-scroll-x">
          {[...photos, ...photos].map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className="shrink-0 w-64 h-44 rounded-lg overflow-hidden"
              style={{ border: '1px solid rgba(239,233,222,0.06)' }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={256}
                height={176}
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-150"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
