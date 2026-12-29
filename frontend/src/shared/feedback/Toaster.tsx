import { CircleAlert, CircleCheck, X } from 'lucide-react'
import { notify, useToasts } from './toasts'

const icons = {
  success: <CircleCheck className="size-5 shrink-0 text-emerald-300" aria-hidden />,
  error: <CircleAlert className="size-5 shrink-0 text-red-300" aria-hidden />,
}

export function Toaster() {
  const toasts = useToasts()

  return (
    <div
      role="status"
      className="fixed inset-x-4 top-4 z-50 flex flex-col gap-2 sm:left-auto sm:w-96"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="flex animate-toast items-center gap-3 rounded-control bg-ink px-4 py-3 text-sm text-white shadow-lg"
        >
          {icons[toast.tone]}
          <p className="flex-1">{toast.message}</p>
          <button aria-label="Cerrar aviso" onClick={() => notify.dismiss(toast.id)}>
            <X className="size-4" aria-hidden />
          </button>
        </div>
      ))}
    </div>
  )
}
