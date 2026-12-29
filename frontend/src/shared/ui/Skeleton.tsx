import { cn } from './cn'

const ROWS = 5

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('animate-pulse rounded-control bg-line/70', className)} />
}

export function SkeletonRows() {
  return (
    <div className="flex flex-col gap-3 rounded-panel border border-line bg-surface p-4">
      {Array.from({ length: ROWS }, (_, row) => (
        <Skeleton key={row} className="h-10" />
      ))}
    </div>
  )
}
