'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface Props {
  defaultCategory?: string
}

export default function ListingSearchWidget({ defaultCategory = '' }: Props) {
  const [city, setCity] = useState('')
  const router = useRouter()

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const params = new URLSearchParams()
    if (city) params.set('city', city)
    if (defaultCategory) params.set('category', defaultCategory)
    router.push(`/search?${params.toString()}`)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-lg">
      <input
        type="text"
        placeholder="Enter city or state..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 bg-white border border-[#e8e8e8] rounded-xl px-4 py-3 text-[#1f1b16] placeholder-gray-400 text-sm outline-none focus:border-[#c07830] transition-colors"
      />
      <button
        type="submit"
        className="bg-[#c07830] hover:bg-[#a8682a] text-white px-6 py-3 rounded-xl text-sm transition-colors duration-150 whitespace-nowrap" style={{ fontWeight: 500 }}
      >
        Find Contractors
      </button>
    </form>
  )
}
