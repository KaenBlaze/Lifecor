import { useState, useRef, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Bell, ChevronDown, Search } from 'lucide-react'
import { useApp } from '@/context/AppContext'

const PAGE_TITLES: Record<string, string> = {
  '/': 'Home',
  '/policy': 'Policy',
  '/payments': 'Payments',
  '/beneficiaries': 'Beneficiaries',
  '/documents': 'Documents',
  '/claims': 'Claims',
  '/support': 'Support',
  '/account': 'Account',
  '/add-coverage': 'Add Coverage',
  '/products': 'Products',
}

function titleFromPath(pathname: string): string {
  return PAGE_TITLES[pathname] ?? 'Portal'
}

export function Topbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { user, policy, logout } = useApp()
  const [query, setQuery] = useState('')
  const [menuOpen, setMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const pageTitle = titleFromPath(pathname)
  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  function handleSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim().toLowerCase()
    if (!q) return
    if (q.includes('pay') || q.includes('premium')) navigate('/payments')
    else if (q.includes('benef')) navigate('/beneficiaries')
    else if (q.includes('doc')) navigate('/documents')
    else if (q.includes('claim')) navigate('/claims')
    else if (q.includes('policy')) navigate('/policy')
    else navigate('/support')
  }

  return (
    <header className="flex h-[62px] shrink-0 items-center gap-4 border-b border-[#E5E7EB] bg-[#F8FAFC] px-6 lg:px-10">
      <div className="flex min-w-0 shrink-0 items-center gap-[15px] text-sm">
        <span className="text-[#919EAB]">Portal</span>
        <span className="h-1 w-1 rounded-full bg-[#919EAB]" aria-hidden />
        <span className="truncate font-normal text-[#1C252E]">{pageTitle}</span>
      </div>

      <form
        onSubmit={handleSearch}
        className="relative mx-auto hidden w-full max-w-[342px] md:block"
      >
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#919EAB]"
          strokeWidth={1.5}
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search policy, payments..."
          className="h-[41px] w-full rounded-xl border border-[#E5E7EB] bg-white pl-10 pr-3 text-sm text-[#1C252E] placeholder:text-[#919EAB] focus:border-[#163824] focus:outline-none focus:ring-2 focus:ring-[#163824]/10"
        />
      </form>

      <div className="ml-auto flex shrink-0 items-center gap-[15px]">
        <button
          type="button"
          className="relative flex h-6 w-6 items-center justify-center text-[#637381]"
          aria-label="Notifications"
        >
          <Bell className="h-6 w-6" strokeWidth={1.5} />
          <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-[#FF2200]" />
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex items-center gap-2.5 rounded-lg py-1 pl-0 pr-1 transition-colors hover:bg-[#F1F5F9]"
          >
            <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-full bg-[#FFE3DF] text-sm font-semibold text-[#163824]">
              {initials}
            </div>
            <div className="hidden min-w-0 text-left sm:block">
              <p className="text-base font-semibold leading-tight text-[#163824]">{user.name}</p>
              <p className="text-[10px] leading-tight text-[#6B7280]">{policy.policyNumber}</p>
            </div>
            <ChevronDown className="hidden h-5 w-5 text-black/60 sm:block" strokeWidth={1.67} />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-50 mt-2 w-48 rounded-xl border border-[#E5E7EB] bg-white py-1 shadow-lg">
              <Link
                to="/account"
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-2 text-sm text-[#163824] hover:bg-[#F8FAFC]"
              >
                Account
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  logout()
                }}
                className="block w-full px-4 py-2 text-left text-sm text-[#6B7280] hover:bg-[#F8FAFC]"
              >
                Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
