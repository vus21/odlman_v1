import { CheckCircle, AlertCircle, X } from 'lucide-react'
import { useToast } from '../context/ToastContext'

export default function ToastContainer() {
  const { toasts, removeToast } = useToast()

  if (toasts.length === 0) return null

  return (
    <div
      className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 max-w-sm w-full pointer-events-none"
      aria-live="polite"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-3 bg-ink text-snow px-5 py-4 shadow-2xl animate-slide-up border border-white/10"
          role="alert"
        >
          {toast.type === 'success' ? (
            <CheckCircle className="w-5 h-5 shrink-0 text-white/80" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0 text-white/80" />
          )}
          <p className="text-sm flex-1 tracking-wide">{toast.message}</p>
          <button
            type="button"
            onClick={() => removeToast(toast.id)}
            className="p-1 hover:opacity-70 transition-opacity"
            aria-label="Dismiss"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  )
}
