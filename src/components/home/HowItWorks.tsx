'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    title: 'Search your area',
    desc: 'Enter your city or state and select a service type — telecom, fiber optic, or copper cable splicing.',
  },
  {
    num: '02',
    title: 'Compare contractors',
    desc: 'Review verified profiles including certifications, service areas, equipment, and customer reviews.',
  },
  {
    num: '03',
    title: 'Request a quote',
    desc: 'Submit a lead form directly to the contractor. Get a response fast for standard or emergency projects.',
  },
]

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hiw-heading', {
        opacity: 0,
        y: 16,
        duration: 0.5,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: { trigger: ref.current, start: 'top 92%' },
      })
      gsap.from('.step-item', {
        opacity: 0,
        y: 12,
        stagger: 0.06,
        duration: 0.4,
        ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="py-16" style={{ background: '#faf9f7', borderTop: '1px solid rgba(31,27,22,0.06)', borderBottom: '1px solid rgba(31,27,22,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <div>
            <div className="hiw-heading mb-8">
              <h2 className="text-3xl sm:text-4xl text-[#1f1b16] mb-4" style={{ fontWeight: 500 }}>
                How it works
              </h2>
              <p className="text-[#5e554a] text-lg">
                Connecting job owners with qualified splice crews in three steps.
              </p>
            </div>

            <div className="space-y-6">
              {steps.map((step, i) => (
                <div key={i} className="step-item flex gap-5">
                  <div className="text-3xl text-[#c4bfb6] leading-none w-10 shrink-0 tabular-nums" style={{ fontWeight: 500 }}>
                    {step.num}
                  </div>
                  <div>
                    <h3 className="text-[#1f1b16] text-lg mb-2" style={{ fontWeight: 500 }}>{step.title}</h3>
                    <p className="text-[#5e554a] text-sm leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:block">
            <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
              <div className="col-span-2 rounded-xl overflow-hidden aspect-video" style={{ border: '1px solid rgba(31,27,22,0.06)' }}>
                <Image
                  src="/images/fiber/IMG_0989.jpg"
                  alt="Fiber optic splice technician"
                  width={480}
                  height={270}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square" style={{ border: '1px solid rgba(31,27,22,0.06)' }}>
                <Image
                  src="/images/co/photo-22192_singular_display_fullPicture.jpeg"
                  alt="Cross-connect frame with color-coded jumper wires"
                  width={240}
                  height={240}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden aspect-square" style={{ border: '1px solid rgba(31,27,22,0.06)' }}>
                <Image
                  src="/images/co/IMG_9691.JPG"
                  alt="ADTRAN telecom equipment rack with active indicator LEDs"
                  width={240}
                  height={240}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
