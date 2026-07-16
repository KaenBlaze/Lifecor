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
    <div className="hidden border-b border-[#E8ECEF] bg-white md:block">
      <div className="flex items-center gap-4 px-10 py-3.5">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-[#6F7782]">Portal</span>
          <span className="text-[#A1A9B3]">/</span>
          <span className="font-medium text-[#21412E]">{current}</span>
        </div>

        <div className="ml-auto flex items-center gap-2">
          <div className="relative hidden items-center lg:flex">
            <Search className="pointer-events-none absolute left-3 h-4 w-4 text-[#A1A9B3]" strokeWidth={1.75} />
            <input
              placeholder="Search policy, payments…"
              className="h-[34px] w-[293px] rounded-xl border border-[#E8ECEF] bg-[#F7F8FA] py-1.5 pl-9 pr-12 text-sm text-[#21412E] placeholder:text-[#A1A9B3] transition duration-150 focus:border-[#FF5A2A] focus:outline-none focus:ring-2 focus:ring-[#FF5A2A]/15"
            />
            <kbd className="absolute right-2.5 rounded border border-[#E8ECEF] bg-white px-1.5 py-0.5 font-mono text-[10px] text-[#A1A9B3]">
              ⌘K
            </kbd>
          </div>
          <button
            aria-label="Notifications"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8ECEF] bg-white text-[#6F7782] transition duration-150 hover:scale-[1.02] hover:text-[#21412E]"
          >
            <Bell className="h-4 w-4" strokeWidth={1.75} />
          </button>
          <button
            onClick={() => navigate('/add-coverage')}
            className="flex h-9 items-center gap-1.5 rounded-xl bg-[#FF5A2A] px-4 text-sm font-medium text-white transition duration-150 hover:scale-[1.02] hover:bg-[#E84E22]"
          >
            Add coverage
            <Plus className="h-3.5 w-3.5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </div>
  )
}
