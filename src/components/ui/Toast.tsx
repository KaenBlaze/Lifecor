import { CheckCircle, Info, X, XCircle } from 'lucide-react'
import { useApp } from '@/context/AppContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useApp()

  if (toasts.length === 0) return null

  return (
    <div className="fixed inset-x-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] z-[60] flex flex-col gap-2 md:inset-x-auto md:bottom-4 md:right-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-slide-in flex max-w-full items-start gap-3 rounded-lg border border-[#E8ECEF] bg-white px-4 py-3 shadow-lg md:max-w-sm md:items-center"
        >
          {toast.type === 'success' && (
            <CheckCircle className="h-5 w-5 shrink-0 text-lifecor-success" />
          )}
          {toast.type === 'error' && (
            <XCircle className="h-5 w-5 shrink-0 text-red-500" />
          )}
          {toast.type === 'info' && (
            <Info className="h-5 w-5 shrink-0 text-lifecor-orange" />
          )}
          <span className="text-sm font-medium text-[#21412E]">{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)} className="text-[#A1A9B3] hover:text-[#6F7782]">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
