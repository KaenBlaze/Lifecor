import {
  FileText,
  FolderClosed,
  Home,
  LifeBuoy,
  MoreHorizontal,
  Plus,
  ShieldCheck,
  UserCircle,
  Users,
  Wallet,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'

const PRIMARY: { to: string; icon: LucideIcon; label: string }[] = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/policy', icon: ShieldCheck, label: 'Policy' },
  { to: '/payments', icon: Wallet, label: 'Pay' },
  { to: '/support', icon: LifeBuoy, label: 'Support' },
]

const MORE: { to: string; icon: LucideIcon; label: string }[] = [
  { to: '/beneficiaries', icon: Users, label: 'Beneficiaries' },
  { to: '/documents', icon: FolderClosed, label: 'Documents' },
  { to: '/claims', icon: FileText, label: 'Claims' },
  { to: '/account', icon: UserCircle, label: 'Account' },
]

export function MobileNav() {
  const [moreOpen, setMoreOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const moreActive = MORE.some((m) => location.pathname === m.to)

  return (
    <>
      {moreOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" onClick={() => setMoreOpen(false)}>
          <div className="absolute inset-0 bg-black/40 animate-fade-in" />
          <div
            className="absolute right-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] left-0 mx-3 rounded-[25px] border border-[rgba(145,158,171,0.12)] bg-white p-4 shadow-xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-900">More</p>
              <button onClick={() => setMoreOpen(false)} className="rounded-lg p-1 text-gray-400 hover:bg-gray-100">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {MORE.map(({ to, icon: Icon, label }) => (
                <button
                  key={to}
                  onClick={() => {
                    setMoreOpen(false)
                    navigate(to)
                  }}
                  className="flex items-center gap-3 rounded-xl border border-[rgba(145,158,171,0.12)] bg-[#F8FAFC] px-3 py-3 text-left text-sm font-medium text-[#163824] transition hover:border-[#FF2200]/30"
                >
                  <Icon className="h-5 w-5 text-[#FF2200]" />
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setMoreOpen(false)
                navigate('/add-coverage')
              }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF2200] px-4 py-3 text-sm font-semibold text-white"
            >
              <Plus className="h-4 w-4" />
              Add Coverage
            </button>
          </div>
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-30 flex w-full items-stretch border-t border-[#E5E7EB] bg-[#F8FAFC]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur lg:hidden">
        {PRIMARY.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${
                isActive ? 'text-[#FF2200]' : 'text-[#6B7280]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#FF2200]' : ''}`} strokeWidth={isActive ? 2.4 : 2} />
                {label}
              </>
            )}
          </NavLink>
        ))}
        <button
          onClick={() => setMoreOpen((v) => !v)}
          className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition ${
            moreOpen || moreActive ? 'text-[#FF2200]' : 'text-[#6B7280]'
          }`}
        >
          <MoreHorizontal className="h-5 w-5" />
          More
        </button>
      </nav>
    </>
  )
}
