import { useLocation, useNavigate } from 'react-router-dom'

export function ConciergeFab() {
  const navigate = useNavigate()
  const location = useLocation()

  if (location.pathname === '/support') return null

  return (
    <button
      onClick={() => navigate('/support')}
      className="fixed bottom-5 right-6 z-30 hidden items-center gap-3 rounded-full bg-[#173F2C] py-2 pl-2 pr-5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] transition-all duration-150 hover:scale-[1.02] hover:bg-[#1F4A35] md:flex"
    >
      <span className="relative flex h-11 w-11 items-center justify-center">
        <span className="absolute inset-[-10px] rounded-full bg-[rgba(255,90,42,0.25)] opacity-40" />
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#FF5A2A] text-sm font-semibold text-white">
          J
        </span>
        <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full border-[1.6px] border-[#173F2C] bg-[#DFF3E6]" />
      </span>
      <span className="text-left leading-tight">
        <span className="block text-[10px] font-semibold tracking-[1.6px] text-[#FF5A2A] uppercase">
          Concierge
        </span>
        <span className="block text-sm font-medium text-white">Talk to Jessica</span>
      </span>
    </button>
  )
}
