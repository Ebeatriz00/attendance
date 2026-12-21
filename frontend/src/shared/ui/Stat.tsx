import { cn } from './cn'

export function Stat({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <div className="flex justify-between gap-4 py-1 text-sm">
      <dt className="text-slate-500">{label}</dt>
      <dd className={cn('tabular-nums', strong && 'text-base font-semibold')}>{value}</dd>
    </div>
  )
}
