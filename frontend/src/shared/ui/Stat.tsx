import type { ReactNode } from 'react'
import { cn } from './cn'

type StatProps = { label: string; value: ReactNode; strong?: boolean }

export function Stat({ label, value, strong }: StatProps) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-1.5 text-sm">
      <dt className={strong ? 'font-semibold' : 'text-muted'}>{label}</dt>
      <dd className={cn('text-right tabular-nums', strong && 'text-base font-bold')}>{value}</dd>
    </div>
  )
}
