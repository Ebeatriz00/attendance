import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from './cn'

const variants = {
  primary:
    'bg-brand-500 text-white enabled:hover:bg-brand-600 disabled:bg-line disabled:text-muted',
  secondary:
    'bg-surface text-ink ring-1 ring-inset ring-line enabled:hover:bg-canvas disabled:bg-canvas disabled:text-muted',
  ghost: 'text-muted enabled:hover:bg-canvas enabled:hover:text-ink disabled:opacity-60',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants
  loading?: boolean
}

export function Button({
  variant = 'primary',
  loading,
  disabled,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex min-h-10 items-center justify-center gap-2 rounded-control px-4 py-2 text-sm font-semibold transition-colors disabled:cursor-not-allowed',
        variants[variant],
        className,
      )}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <LoaderCircle className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  )
}
