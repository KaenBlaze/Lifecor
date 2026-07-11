import { CheckCircle, Info, X, XCircle } from 'lucide-react'
import { useApp } from '@/context/AppContext'

export function ToastContainer() {
  const { toasts, dismissToast } = useApp()

  if (toasts.length === 0) return null

  return (
    <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="animate-slide-in flex items-center gap-3 rounded-lg border border-gray-100 bg-white px-4 py-3 shadow-lg"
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
          <span className="text-sm font-medium text-gray-800">{toast.message}</span>
          <button onClick={() => dismissToast(toast.id)} className="text-gray-400 hover:text-gray-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
