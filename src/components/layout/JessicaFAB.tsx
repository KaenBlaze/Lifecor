import { MessageCircle } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

export function JessicaFAB() {
  const navigate = useNavigate()
  const location = useLocation()

  if (location.pathname === '/jessica') return null

  return (
    <button
      onClick={() => navigate('/jessica')}
      className="fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-lifecor-orange px-5 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-lifecor-orange-hover hover:shadow-xl md:right-6 md:bottom-6"
    >
      <MessageCircle className="h-5 w-5" />
      <span className="hidden sm:inline">Talk to Jessica</span>
    </button>
  )
}
