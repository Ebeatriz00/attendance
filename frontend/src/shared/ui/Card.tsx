import type { ReactNode } from 'react'
import { cn } from './cn'

export function Card({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <section className={cn('rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200', className)}>
      {children}
    </section>
  )
}
