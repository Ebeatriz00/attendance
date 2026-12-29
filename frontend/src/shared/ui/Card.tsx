import type { ReactNode } from 'react'
import { cn } from './cn'

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn('rounded-panel border border-line bg-surface p-4 sm:p-6', className)}>
      {children}
    </section>
  )
}
