import { Download, FileText } from 'lucide-react'
import { useState } from 'react'
import { useApp } from '@/context/AppContext'
import { formatDate } from '@/data/mock'
import type { PolicyDocument } from '@/types'

const CATEGORIES: PolicyDocument['category'][] = ['Policy', 'Billing', 'Tax', 'Notices']

const cardClass =
  'rounded-[20px] border border-[rgba(220,215,205,0.7)] bg-[#FDFCF8] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)]'

export function DocumentsPage() {
  const { documents, addToast } = useApp()
  const [filter, setFilter] = useState<'All' | PolicyDocument['category']>('All')

  const visible = documents.filter((d) => filter === 'All' || d.category === filter)

  return (
    <div className="animate-fade-in mx-auto max-w-[1152px] space-y-8 py-2">
      <div>
        <p className="text-xs font-semibold tracking-[1.92px] text-[#FF2200] uppercase">Documents</p>
        <h1 className="mt-2 font-display text-[1.75rem] font-semibold leading-[1.25] tracking-[-1.1px] text-[#0A140E] sm:text-[2rem] md:text-[44px] md:leading-[55px]">
          Documents
        </h1>
        <p className="mt-2 max-w-xl text-base leading-6 text-[#4D5950]">
          Download your policy, billing, and tax documents.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['All', ...CATEGORIES] as const).map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`min-h-10 rounded-full border px-3.5 py-2 text-sm font-medium transition md:min-h-0 md:py-1.5 md:text-xs ${
              filter === cat
                ? 'border-[#163824] bg-[#163824] text-[#F9F5EA]'
                : 'border-[#DCD7CD] bg-[#FDFCF8] text-[#4D5950] hover:border-[#163824]/40'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className={`${cardClass} overflow-hidden`}>
        <div className="divide-y divide-[rgba(220,215,205,0.7)]">
          {visible.map((doc) => (
            <button
              key={doc.id}
              onClick={() => addToast('info', `Downloading ${doc.name}...`)}
              className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-[rgba(236,231,221,0.35)]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[rgba(236,231,221,0.6)]">
                <FileText className="h-5 w-5 text-[#163824]" strokeWidth={1.67} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#0A140E]">{doc.name}</p>
                <p className="text-xs text-[#4D5950]">
                  {doc.category} · {formatDate(doc.date)} · {doc.size}
                </p>
              </div>
              <Download className="h-4 w-4 shrink-0 text-[#163824]" strokeWidth={1.5} />
            </button>
          ))}
          {visible.length === 0 && (
            <p className="px-5 py-10 text-center text-sm text-[#4D5950]">No documents in this category.</p>
          )}
        </div>
      </div>

      <p className="text-center text-xs text-[#4D5950]">
        Documents are provided electronically. Contact Jessica if you need a printed copy mailed.
      </p>
    </div>
  )
}
