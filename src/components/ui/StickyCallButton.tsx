'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import gsap from 'gsap'

const SESSION_KEY = 'splicelist_sticky_dismissed'

export default function StickyCallButton() {
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const shownRef = useRef(false)

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY) === '1') {
      setDismissed(true)
    }
  }, [])

  useEffect(() => {
    if (dismissed) return

    function onScroll() {
      if (window.scrollY > 600 && !shownRef.current) {
        shownRef.current = true
        setVisible(true)
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [dismissed])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    if (visible) {
      gsap.fromTo(
        el,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, ease: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      )
    }
  }, [visible])

  function handleDismiss() {
    const el = containerRef.current
    sessionStorage.setItem(SESSION_KEY, '1')
    if (el) {
      gsap.to(el, {
        y: 24,
        opacity: 0,
        duration: 0.25,
        ease: 'power2.in',
        onComplete: () => setDismissed(true),
      })
    } else {
      setDismissed(true)
    }
  }

  if (!visible || dismissed) return null

  return (
    <div
      ref={containerRef}
      className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2"
      style={{ opacity: 0 }}
    >
      <Link
        href="/search"
        className="flex items-center gap-2 bg-[#c07830] hover:bg-[#a8682a] text-white text-sm px-5 py-3 rounded-lg transition-colors duration-150 whitespace-nowrap"
        style={{ fontWeight: 500 }}
        title="Find Contractors"
      >
        <svg
          className="w-4 h-4 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
        </svg>
        <span className="sm:inline hidden">Find Contractors</span>
      </Link>
      <button
        onClick={handleDismiss}
        className="self-center w-6 h-6 rounded-full bg-[#f3f1ed] hover:bg-[#e5e1da] text-[#7b7266] hover:text-[#1f1b16] text-xs flex items-center justify-center transition-colors duration-150"
        aria-label="Dismiss"
        title="Dismiss"
      >
        &times;
      </button>
    </div>
  )
}
