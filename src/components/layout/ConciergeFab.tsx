import { useLocation, useNavigate } from 'react-router-dom'

export function ConciergeFab() {
  const navigate = useNavigate()
  const location = useLocation()

  if (location.pathname === '/support') return null

  return (
    <button
      onClick={() => navigate('/support')}
      className="fixed bottom-5 right-6 z-30 hidden items-center gap-3 rounded-full bg-[#163824] py-2 pl-2 pr-5 shadow-[0px_2px_6px_rgba(15,25,18,0.06),0px_24px_48px_-20px_rgba(15,25,18,0.18)] transition hover:bg-[#1a4530] md:flex"
    >
      <span className="relative flex h-11 w-11 items-center justify-center">
        <span className="absolute inset-[-10px] rounded-full bg-[rgba(244,102,34,0.35)] opacity-40" />
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#FF2200] font-display text-sm font-semibold text-white">
          J
        </span>
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-[1.6px] border-[#163824] bg-[#00D492]" />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[10px] font-semibold tracking-[1.6px] text-[#FF2200] uppercase">
          Concierge
        </span>
        <span className="block text-sm font-medium text-[#F9F5EA]">Talk to Jessica</span>
      </span>
    </button>
  )
}
