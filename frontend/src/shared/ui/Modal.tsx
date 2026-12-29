import { X } from 'lucide-react'
import { useEffect, useId, useRef, type ReactNode } from 'react'
import { cn } from './cn'

type ModalProps = {
  open: boolean
  title: string
  placement?: 'center' | 'side'
  onClose: () => void
  children: ReactNode
}

const placements = {
  center: 'm-auto w-[calc(100%-2rem)] max-w-md rounded-panel',
  side: 'mr-0 ml-auto h-dvh max-h-dvh w-full max-w-lg open:animate-drawer',
}

export function Modal({ open, title, placement = 'center', onClose, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      className={cn('bg-surface p-6 text-ink shadow-xl backdrop:bg-ink/50', placements[placement])}
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 id={titleId} className="text-lg font-bold">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Cerrar"
          className="-mr-2 grid size-10 place-items-center rounded-control text-muted hover:bg-canvas"
          onClick={onClose}
        >
          <X className="size-5" aria-hidden />
        </button>
      </div>
      {open && children}
    </dialog>
  )
}
