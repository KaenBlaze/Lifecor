import {
  ChevronDown,
  ClipboardList,
  CreditCard,
  FileText,
  Headphones,
  Home,
  LayoutGrid,
  MessageCircle,
  PlusCircle,
  Shield,
  User,
  Users,
  Calculator,
} from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useApp } from '@/context/AppContext'
import { useState } from 'react'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/products', icon: LayoutGrid, label: 'Products' },
  { to: '/quote', icon: Calculator, label: 'Quote' },
  { to: '/applications', icon: ClipboardList, label: 'Applications' },
  { to: '/support', icon: Headphones, label: 'Support' },
  { to: '/coverage', icon: Shield, label: 'My Coverage' },
  { to: '/beneficiaries', icon: Users, label: 'Beneficiaries' },
  { to: '/payments', icon: CreditCard, label: 'Payments' },
  { to: '/add-coverage', icon: PlusCircle, label: 'Add Coverage' },
  { to: '/jessica', icon: MessageCircle, label: 'Jessica' },
]

export function Sidebar() {
  const { user, logout } = useApp()
  const navigate = useNavigate()
  const [profileOpen, setProfileOpen] = useState(false)

  return (
    <aside className="flex h-full w-[260px] shrink-0 flex-col bg-lifecor-navy text-white">
      <div className="flex items-center gap-3 px-5 py-6">
        <img src="/brand/lifecor-icon.png" alt="Lifecor" className="h-9 w-9 rounded-sm object-cover" />
        <span className="font-serif text-lg font-semibold tracking-[0.15em]">LIFECOR</span>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                isActive
                  ? 'bg-lifecor-navy-muted text-white'
                  : 'text-white/70 hover:bg-white/5 hover:text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <span className="absolute top-1/2 left-0 h-8 w-1 -translate-y-1/2 rounded-r bg-lifecor-orange" />
                )}
                <Icon className={`h-5 w-5 ${isActive ? 'text-lifecor-orange' : ''}`} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mx-4 mb-4 rounded-lg bg-lifecor-navy-light/60 p-4">
        <div className="flex items-start gap-2">
          <Shield className="mt-0.5 h-4 w-4 shrink-0 text-lifecor-orange" />
          <div>
            <p className="text-xs leading-relaxed text-white/80">
              Simple protection. Fast decisioning.
            </p>
            <p className="mt-1 text-xs font-semibold text-lifecor-orange">
              Get covered in minutes
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-3 py-3">
        <button
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 transition hover:bg-white/5"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-lifecor-orange text-sm font-bold">
            JD
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium">{user.name}</p>
            <p className="text-xs text-white/50">Policyholder</p>
          </div>
          <ChevronDown className={`h-4 w-4 text-white/50 transition ${profileOpen ? 'rotate-180' : ''}`} />
        </button>
        {profileOpen && (
          <div className="mt-1 space-y-1 animate-fade-in">
            <button
              onClick={() => navigate('/profile')}
              className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              <User className="h-4 w-4" />
              Profile / Settings
            </button>
            <button
              onClick={() => navigate('/profile')}
              className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-white/70 hover:bg-white/5 hover:text-white"
            >
              <FileText className="h-4 w-4" />
              Documents
            </button>
            <button
              onClick={logout}
              className="flex w-full items-center gap-2 rounded-lg px-4 py-2 text-sm text-red-300 hover:bg-white/5"
            >
              Log out
            </button>
          </div>
        )}
      </div>
    </aside>
  )
}
