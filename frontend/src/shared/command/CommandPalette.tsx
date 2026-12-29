import { useEffect, useRef } from 'react'
import { CommandSearch } from './CommandSearch'
import type { Command } from './filterCommands'

type CommandPaletteProps = { open: boolean; commands: Command[]; onClose: () => void }

export function CommandPalette({ open, commands, onClose }: CommandPaletteProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    if (open) ref.current?.showModal()
    else ref.current?.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
      aria-label="Buscador"
      className="mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-xl overflow-hidden rounded-panel bg-surface text-ink shadow-2xl backdrop:bg-ink/50"
    >
      {open && <CommandSearch commands={commands} onClose={onClose} />}
    </dialog>
  )
}
