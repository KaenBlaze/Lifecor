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
    <div className="flex h-screen overflow-hidden bg-[#F9F3E6]">
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <header className="flex items-center justify-between border-b border-[#DCD7CD]/70 bg-[#F9F3E6]/80 px-4 py-3 md:hidden">
          <div className="flex items-center gap-2.5">
            <LifecorIcon className="h-9 w-9" />
            <span className="font-serif text-[1.625rem] leading-none tracking-[-0.6px] uppercase text-[#0A140E]">
              Lifecor
            </span>
          </div>
          <button
            onClick={() => navigate('/support')}
            aria-label="Get help"
            className="rounded-full p-2 text-[#163824] hover:bg-[#ECE7DD]"
          >
            <LifeBuoy className="h-5 w-5" />
          </button>
        </header>

        <Topbar />

        <main className="flex-1 overflow-y-auto">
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
