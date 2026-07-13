import { Bell, Plus, Search } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'

const CRUMB: Record<string, string> = {
  '/': 'Overview',
  '/policy': 'My Coverage',
  '/beneficiaries': 'Beneficiaries',
  '/payments': 'Payments',
  '/add-coverage': 'Add Coverage',
  '/products': 'Products',
  '/support': 'Support',
  '/documents': 'Documents',
  '/claims': 'Claims',
  '/account': 'Account',
}

export function Topbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const current = CRUMB[location.pathname] ?? 'Overview'

  return (
    <div className="hidden border-b border-[#DCD7CD]/70 bg-[#F9F3E6]/80 md:block">
      <div className="flex items-center gap-4 px-10 py-3.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#4D5950]">Portal</span>
          <span className="text-[#4D5950]/50">/</span>
          <span className="font-medium text-[#0A140E]">{current}</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden items-center lg:flex">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#4D5950]" strokeWidth={1.75} />
            <input
              placeholder="Search policy, payments…"
              className="h-[34px] w-[293px] rounded-full border border-[#DCD7CD] bg-[#FDFCF8] py-1.5 pl-9 pr-12 text-sm text-[#0A140E] shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] placeholder:text-[#4D5950]/70 focus:border-[#163824]/40 focus:outline-none"
            />
            <kbd className="absolute right-2.5 rounded border border-[#DCD7CD] bg-[#ECE7DD] px-1.5 py-0.5 font-mono text-[10px] text-[#4D5950]">
              ⌘K
            </kbd>
          </div>
          <button
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#DCD7CD] bg-[#FDFCF8] text-[#0A140E]/70 shadow-[0px_1px_2px_rgba(15,25,18,0.04),0px_8px_24px_-12px_rgba(15,25,18,0.08)] transition hover:text-[#0A140E]"
          >
            <Bell className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            onClick={() => navigate('/add-coverage')}
            className="flex h-9 items-center gap-1.5 rounded-full bg-[#163824] px-4 text-sm font-medium text-[#F9F5EA] transition hover:bg-[#1a4530]"
          >
            Add coverage
            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}
