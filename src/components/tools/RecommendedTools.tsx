import Link from 'next/link'
import { getFeaturedTools, getToolsForCategory } from '@/lib/tools'
import type { Tool } from '@/lib/tools'
import ToolCard from '@/components/tools/ToolCard'

interface Props {
  splicingCategory?: 'FIBER' | 'TELECOM' | 'COPPER'
  limit?: number
}

export default function RecommendedTools({ splicingCategory, limit = 4 }: Props) {
  const tools: Tool[] = splicingCategory
    ? getToolsForCategory(splicingCategory).slice(0, limit)
    : getFeaturedTools().slice(0, limit)

  if (tools.length === 0) return null

  return (
    <section className="py-16 border-t border-[#e8e8e8]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl text-[#1f1b16] mb-1" style={{ fontWeight: 500 }}>Recommended Equipment</h2>
            <p className="text-[#5e554a] text-sm">
              {splicingCategory
                ? `Tools used by professional ${splicingCategory === 'FIBER' ? 'fiber optic' : splicingCategory === 'COPPER' ? 'copper cable' : 'telecom'} splice crews.`
                : 'Field-tested gear used by professional splice crews.'}
            </p>
          </div>
          <Link
            href="/tools"
            className="text-[#8b5a21] hover:text-[#a8682a] text-sm transition-colors duration-150 hidden sm:block whitespace-nowrap" style={{ fontWeight: 500 }}
          >
            See All Tools &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tools.map((tool) => (
            <ToolCard key={tool.id} tool={tool} />
          ))}
        </div>

        <div className="mt-4 sm:hidden">
          <Link href="/tools" className="text-[#8b5a21] text-sm" style={{ fontWeight: 500 }}>
            See All Tools &rarr;
          </Link>
        </div>

        <p className="text-[#5e554a] text-xs mt-6">
          Affiliate links — SpliceList earns a small commission at no cost to you.
        </p>
      </div>
    </section>
  )
}
