import { cn } from './cn'

export const fieldLabel = 'text-sm font-medium'

export const fieldControl = (error?: string) =>
  cn(
    'min-h-10 w-full rounded-control border bg-surface px-3 py-2 text-base outline-none focus:border-accent-600 focus:ring-2 focus:ring-accent-600/30 disabled:bg-canvas disabled:text-muted sm:text-sm',
    error ? 'border-red-600' : 'border-slate-400',
  )
