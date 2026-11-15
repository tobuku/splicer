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
        y: 25,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 92%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-14 bg-[#1a1a3e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ig-heading mb-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white/90 mb-2">
            Built for the Industry
          </h2>
          <p className="text-white/50 text-sm max-w-xl mx-auto">
            From central offices to cable vaults — SpliceList is the directory built by people who know what a 66-block looks like.
          </p>
        </div>
      </div>
      <div className="overflow-hidden">
        <div className="flex gap-3 animate-scroll-x">
          {[...photos, ...photos].map((photo, i) => (
            <div
              key={`${photo.src}-${i}`}
              className="shrink-0 w-64 h-44 rounded-lg overflow-hidden ring-1 ring-white/10"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={256}
                height={176}
                className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
