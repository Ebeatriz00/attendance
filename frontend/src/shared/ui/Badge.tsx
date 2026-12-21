import type { ReactNode } from 'react'
import { cn } from './cn'

const tones = {
  neutral: 'bg-slate-100 text-slate-700',
  info: 'bg-brand-50 text-brand-600',
  success: 'bg-emerald-50 text-emerald-700',
}

export function Badge({
  tone = 'neutral',
  children,
}: {
  tone?: keyof typeof tones
  children: ReactNode
}) {
  return (
    <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', tones[tone])}>
      {children}
    </span>
  )
}
