import { LifeBuoy } from 'lucide-react'
import { Outlet, useNavigate } from 'react-router-dom'
import { LifecorIcon } from '@/components/ui/LifecorIcon'
import { ConciergeFab } from './ConciergeFab'
import { MobileNav } from './MobileNav'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'

export function AppLayout() {
  const navigate = useNavigate()

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F8FA]">
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-[#E8ECEF] bg-white px-4 py-3 md:hidden">
          <div className="flex items-center gap-2.5">
            <LifecorIcon className="h-9 w-9" />
            <span className="text-[1.625rem] font-bold leading-none tracking-[-0.02em] uppercase text-[#21412E]">
              Lifecor
            </span>
          </div>
          <button
            onClick={() => navigate('/support')}
            aria-label="Get help"
            className="rounded-xl p-2 text-[#173F2C] transition duration-150 hover:bg-[#F7F8FA]"
          >
            <LifeBuoy className="h-5 w-5" strokeWidth={1.75} />
          </button>
        </header>

        <Topbar />

        <main className="flex-1 overflow-y-auto bg-[#F7F8FA]">
          <div className="mx-auto w-full max-w-[1152px] px-4 pb-safe-nav pt-4 md:px-10 md:pb-10 md:pt-8 [&>*]:min-w-0">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileNav />
      <ConciergeFab />
    </div>
  )
}
