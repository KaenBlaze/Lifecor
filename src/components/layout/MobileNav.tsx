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
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMoreOpen(false)}>
          <div className="absolute inset-0 bg-black/40 animate-fade-in" />
          <div
            className="absolute right-0 bottom-[calc(4.25rem+env(safe-area-inset-bottom,0px))] left-0 mx-3 rounded-[20px] border border-[#E8ECEF] bg-white p-4 shadow-[0_8px_24px_rgba(0,0,0,0.06)] animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-semibold text-[#21412E]">More</p>
              <button onClick={() => setMoreOpen(false)} className="rounded-xl p-1 text-[#A1A9B3] hover:bg-[#F7F8FA]">
                <X className="h-4 w-4" strokeWidth={1.75} />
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
                  className="flex items-center gap-3 rounded-xl border border-[#E8ECEF] bg-[#F7F8FA] px-3 py-3 text-left text-sm font-medium text-[#21412E] transition duration-150 hover:border-[#FF5A2A]/30"
                >
                  <Icon className="h-5 w-5 text-[#173F2C]" strokeWidth={1.75} />
                  {label}
                </button>
              ))}
            </div>
            <button
              onClick={() => {
                setMoreOpen(false)
                navigate('/add-coverage')
              }}
              className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#FF5A2A] px-4 text-sm font-semibold text-white transition duration-150 hover:bg-[#E84E22]"
            >
              <Plus className="h-4 w-4" strokeWidth={1.75} />
              Add Coverage
            </button>
          </div>
        </div>
      )}

      <nav className="fixed inset-x-0 bottom-0 z-30 flex items-stretch border-t border-[#E8ECEF] bg-white/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur md:hidden">
        {PRIMARY.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition duration-150 ${
                isActive ? 'text-[#FF5A2A]' : 'text-[#A1A9B3]'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`h-5 w-5 ${isActive ? 'text-[#FF5A2A]' : ''}`} strokeWidth={1.75} />
                {label}
              </>
            )}
          </NavLink>
        ))}
        <button
          onClick={() => setMoreOpen((v) => !v)}
          className={`flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-medium transition duration-150 ${
            moreOpen || moreActive ? 'text-[#FF5A2A]' : 'text-[#A1A9B3]'
          }`}
        >
          <MoreHorizontal className="h-5 w-5" strokeWidth={1.75} />
          More
        </button>
      </nav>
    </>
  )
}
