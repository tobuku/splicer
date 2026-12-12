import Link from 'next/link'
import Image from 'next/image'

const categories = [
  { label: 'Telecom Cable Splicing', href: '/telecom-cable-splicing' },
  { label: 'Fiber Optic Splicing', href: '/fiber-optic-splicing' },
  { label: 'Copper Cable Splicing', href: '/copper-cable-splicing' },
]

const states = ['California', 'Texas', 'Florida', 'New York', 'Illinois', 'Ohio', 'Georgia', 'Washington']

export default function Footer() {
  return (
    <footer style={{ background: '#faf9f7', borderTop: '1px solid rgba(31,27,22,0.06)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Image
                src="/images/splicelist_logo.jpg"
                alt="SpliceList"
                width={130}
                height={36}
                className="h-9 w-auto object-contain"
              />
              <span className="text-lg text-[#1f1b16]" style={{ fontWeight: 500 }}>Splice<span className="text-[#c07830]">List</span></span>
            </div>
            <p className="text-[#5e554a] text-sm leading-relaxed">
              The national directory for certified telecom, fiber optic, and copper cable splicing contractors.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-[#1f1b16] mb-4 text-sm" style={{ fontWeight: 500 }}>Services</h3>
            <ul className="space-y-2">
              {categories.map((c) => (
                <li key={c.href}>
                  <Link href={c.href} className="text-[#5e554a] hover:text-[#8b5a21] text-sm transition-colors duration-150">
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Top States */}
          <div>
            <h3 className="text-[#1f1b16] mb-4 text-sm" style={{ fontWeight: 500 }}>Top states</h3>
            <ul className="space-y-2">
              {states.map((s) => (
                <li key={s}>
                  <Link
                    href={`/locations/${s.toLowerCase().replace(/\s+/g, '-')}`}
                    className="text-[#5e554a] hover:text-[#8b5a21] text-sm transition-colors duration-150"
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-[#1f1b16] mb-4 text-sm" style={{ fontWeight: 500 }}>Company</h3>
            <ul className="space-y-2">
              {[
                { label: 'List Your Business', href: '/listings/submit' },
                { label: 'Tools & Equipment', href: '/tools' },
                { label: 'Pricing', href: '/pricing' },
                { label: 'Blog', href: '/blog' },
                { label: 'Search', href: '/search' },
              ].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-[#5e554a] hover:text-[#8b5a21] text-sm transition-colors duration-150">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-4 flex flex-col sm:flex-row justify-between items-center gap-4" style={{ borderTop: '1px solid rgba(31,27,22,0.06)' }}>
          <p className="text-[#7b7266] text-xs">
            &copy; {new Date().getFullYear()} SpliceList. All rights reserved.
          </p>
          <p className="text-[#7b7266] text-xs">
            splicelist.com
          </p>
        </div>
      </div>
    </footer>
  )
}
