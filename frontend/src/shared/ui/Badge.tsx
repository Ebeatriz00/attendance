import type { ReactNode } from 'react'
import { cn } from './cn'

const tones = {
  neutral: 'bg-canvas text-muted ring-line',
  info: 'bg-accent-50 text-accent-600 ring-accent-600/25',
  success: 'bg-emerald-50 text-emerald-800 ring-emerald-700/25',
  warning: 'bg-amber-50 text-amber-900 ring-amber-700/25',
  danger: 'bg-red-50 text-red-800 ring-red-700/25',
}

export function Badge({
  tone = 'neutral',
  children,
}: {
  tone?: keyof typeof tones
  children: ReactNode
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold whitespace-nowrap ring-1 ring-inset',
        tones[tone],
      )}
    >
      {children}
    </span>
  )
}
