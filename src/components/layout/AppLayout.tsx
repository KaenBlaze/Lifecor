import { Outlet } from 'react-router-dom'
import { Sidebar } from './Sidebar'
import { Topbar } from './Topbar'
import { MobileNav } from './MobileNav'

export function AppLayout() {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <div className="hidden lg:flex">
        <Sidebar />
      </div>

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Topbar />
        <main className="flex-1 overflow-x-hidden px-4 py-6 pb-safe-nav sm:px-6 lg:px-10 lg:pb-8">
          <div className="mx-auto w-full max-w-[1190px]">
            <Outlet />
          </div>
        </main>
      </div>

      <MobileNav />
    </div>
  )
}
