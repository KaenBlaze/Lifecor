import {
  ChevronUp,
  FileText,
  FolderClosed,
  Home,
  LifeBuoy,
  Plus,
  ShieldCheck,
  UserCircle,
  Users,
  Wallet,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { LifecorIcon } from '@/components/ui/LifecorIcon'
import { useApp } from '@/context/AppContext'
import { cn } from '@/lib/utils'

const NAV: { to: string; icon: LucideIcon; label: string }[] = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/policy', icon: ShieldCheck, label: 'Policy' },
  { to: '/payments', icon: Wallet, label: 'Payments' },
  { to: '/beneficiaries', icon: Users, label: 'Beneficiaries' },
  { to: '/documents', icon: FolderClosed, label: 'Documents' },
  { to: '/claims', icon: FileText, label: 'Claims' },
  { to: '/support', icon: LifeBuoy, label: 'Support' },
  { to: '/account', icon: UserCircle, label: 'Account' },
]

const navItemBase =
  'flex w-full items-center gap-2.5 rounded-lg px-[15px] py-2.5 text-[13px] font-medium transition-colors'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')

  return (
    <aside className="flex h-full w-[250px] shrink-0 flex-col border-r border-[#E5E7EB] bg-[#F8FAFC]">
      <a
        href="/"
        className="flex h-[62px] shrink-0 items-center gap-2.5 border-b border-[#E5E7EB] px-[15px]"
      >
        <LifecorIcon className="h-[39px] w-[40px] shrink-0" />
        <span className="font-[Montserrat] text-[22px] font-bold leading-[27px] text-[#1C252E]">
          LIFECOR
        </span>
      </a>

      <nav className="flex flex-1 flex-col overflow-y-auto px-[15px] py-5">
        <p className="mb-2.5 text-xs font-medium uppercase tracking-[0.05em] text-[#919EAB]">
          Menu
        </p>

        <ul className="flex flex-col gap-0.5">
          {NAV.map(({ to, icon: Icon, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === '/'}
                onClick={onNavigate}
                className={({ isActive }) =>
                  cn(
                    navItemBase,
                    isActive
                      ? 'bg-[#FFE3DF] text-[#FF2200]'
                      : 'text-[#6B7280] hover:bg-[#F1F5F9]',
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon
                      className={cn(
                        'h-[22px] w-[22px] shrink-0',
                        isActive ? 'text-[#FF2200]' : 'text-[#6B7280]',
                      )}
                      strokeWidth={1.75}
                    />
                    <span>{label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}

          <li>
            <button
              type="button"
              onClick={() => {
                onNavigate?.()
                navigate('/add-coverage')
              }}
              className={cn(navItemBase, 'text-[#6B7280] hover:bg-[#F1F5F9]')}
            >
              <Plus className="h-[22px] w-[22px] shrink-0 text-[#6B7280]" strokeWidth={1.75} />
              <span>Add Coverage</span>
            </button>
          </li>
        </ul>

        <div className="mt-auto pt-6">
          <div className="rounded-[20px] border border-[#E5E7EB] bg-white p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#FF2200]">
              Coverage tip
            </p>
            <p className="mt-2 text-sm leading-[23px] text-[#6B7280]">
              Simple protection. Fast decisioning. Someone who picks up 24/7.
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigate?.()
                navigate('/add-coverage')
              }}
              className="mt-3 text-sm font-medium text-[#FF2200] hover:underline"
            >
              Get covered in minutes →
            </button>
          </div>
        </div>
      </nav>

      <div className="relative shrink-0 border-t border-[#E5E7EB]">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex w-full items-center gap-2.5 px-[15px] py-4 text-left transition hover:bg-[#F1F5F9]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFE3DF] text-sm font-semibold text-[#163824]">
            {initials}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-semibold text-[#163824]">
              {user.name.split(' ')[0]}
            </p>
            <p className="text-xs text-[#6B7280]">Policyholder · POL-1001</p>
          </div>
          <ChevronUp
            className={cn(
              'h-4 w-4 shrink-0 text-[#6B7280] transition',
              menuOpen ? '' : 'rotate-180',
            )}
            strokeWidth={1.75}
          />
        </button>
        {menuOpen && (
          <div className="absolute right-3 bottom-full left-3 mb-1 space-y-1 rounded-xl border border-[#E5E7EB] bg-white p-2 shadow-lg">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onNavigate?.()
                navigate('/account')
              }}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#163824] hover:bg-[#F8FAFC]"
            >
              Account & Settings
            </button>
            <button
              type="button"
              onClick={logout}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#FF2200] hover:bg-[#F8FAFC]"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
