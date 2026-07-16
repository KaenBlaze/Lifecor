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
import { NavLink, useNavigate } from 'react-router-dom'
import { LifecorIcon } from '@/components/ui/LifecorIcon'
import { useApp } from '@/context/AppContext'
import { useState } from 'react'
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
  'flex h-10 w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-all duration-150'

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <aside className="flex h-full w-[288px] shrink-0 flex-col border-r border-[#E8ECEF] bg-white text-[#21412E]">
      {/* Brand */}
      <a
        href="/"
        className="flex h-24 items-center gap-2.5 px-6 pb-8 pt-7"
      >
        <LifecorIcon className="h-[41px] w-[42px]" />
        <span className="text-[1.75rem] font-bold leading-none tracking-[-0.02em] text-[#21412E] uppercase">
          Lifecor
        </span>
      </a>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col px-3 pb-6">
        <div className="flex flex-col">
          <p className="px-3 pt-3 pb-2 text-[10.88px] font-semibold leading-4 tracking-[1.7408px] text-[#A1A9B3] uppercase">
            Menu
          </p>

          <ul className="flex flex-col">
            {NAV.map(({ to, icon: Icon, label }, index) => (
              <li key={to} className={cn(index > 0 && 'pt-0.5')}>
                <NavLink
                  to={to}
                  end={to === '/'}
                  onClick={onNavigate}
                  className={({ isActive }) =>
                    cn(
                      navItemBase,
                      isActive
                        ? 'bg-[#FFF1EC] font-semibold text-[#21412E]'
                        : 'font-normal text-[#6F7782] hover:bg-[#F7F8FA] hover:text-[#21412E]',
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          'h-[16.8px] w-[16.8px] shrink-0',
                          isActive ? 'text-[#FF5A2A]' : 'text-[#6F7782]',
                        )}
                        strokeWidth={1.75}
                      />
                      <span>{label}</span>
                      {to === '/' && !isActive && (
                        <span className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF5A2A]" />
                      )}
                    </>
                  )}
                </NavLink>
              </li>
            ))}

            {/* Add Coverage — same as nav link style in design */}
            <li className="pt-0.5">
              <button
                type="button"
                onClick={() => {
                  onNavigate?.()
                  navigate('/add-coverage')
                }}
                className={cn(
                  navItemBase,
                  'font-normal text-[#6F7782] hover:bg-[#F7F8FA] hover:text-[#21412E]',
                )}
              >
                <Plus className="h-[16.8px] w-[16.8px] shrink-0 text-[#6F7782]" strokeWidth={1.75} />
                <span>Add Coverage</span>
              </button>
            </li>
          </ul>
        </div>

        {/* Divider */}
        <div className="mt-4">
          <div className="h-px w-full bg-[#E8ECEF]" />
        </div>

        {/* Coverage tip */}
        <div className="mt-auto px-0 pt-4">
          <div className="rounded-[20px] border border-[#E8ECEF] bg-[#F7F8FA] p-4">
            <p className="text-xs font-semibold leading-4 tracking-[1.68px] text-[#FF5A2A] uppercase">
              Coverage tip
            </p>
            <p className="mt-2 text-sm leading-[23px] text-[#6F7782]">
              Simple protection. Fast decisioning. Someone who picks up 24/7.
            </p>
            <button
              type="button"
              onClick={() => {
                onNavigate?.()
                navigate('/add-coverage')
              }}
              className="mt-3 text-sm font-medium leading-5 text-[#FF5A2A] hover:underline"
            >
              Get covered in minutes →
            </button>
          </div>
        </div>
      </nav>

      {/* Member footer */}
      <div className="relative border-t border-[#E8ECEF]">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-[72.8px] w-full items-center gap-3 px-5 py-4 text-left transition duration-150 hover:bg-[#F7F8FA]"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173F2C] text-sm font-semibold text-white">
            {user.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-base font-medium leading-6 text-[#21412E]">
              {user.name.split(' ')[0]}
            </p>
            <p className="text-xs leading-4 text-[#A1A9B3]">
              Policyholder · POL-1001
            </p>
          </div>
          <ChevronUp
            className={cn(
              'h-4 w-4 shrink-0 text-[#6F7782] transition duration-150',
              menuOpen ? '' : 'rotate-180',
            )}
            strokeWidth={1.75}
          />
        </button>
        {menuOpen && (
          <div className="absolute bottom-full right-3 left-3 mb-1 space-y-1 rounded-xl border border-[#E8ECEF] bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.06)] animate-fade-in">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false)
                onNavigate?.()
                navigate('/account')
              }}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-[#21412E] hover:bg-[#F7F8FA]"
            >
              Account & Settings
            </button>
            <button
              type="button"
              onClick={logout}
              className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-[#F7F8FA]"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
