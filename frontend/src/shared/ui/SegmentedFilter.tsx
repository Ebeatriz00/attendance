import { cn } from './cn'

type SegmentedFilterProps<T extends string> = {
  label: string
  value: T
  options: Array<{ value: T; label: string; count?: number }>
  onChange: (value: T) => void
}

export function SegmentedFilter<T extends string>({
  label,
  value,
  options,
  onChange,
}: SegmentedFilterProps<T>) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex w-fit rounded-control border border-line bg-surface p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(
            'min-h-8 rounded px-3 text-sm font-medium whitespace-nowrap transition-colors',
            option.value === value ? 'bg-ink text-white' : 'text-muted hover:text-ink',
          )}
        >
          {option.label}
          {option.count !== undefined && (
            <span className="ml-1.5 tabular-nums opacity-80">{option.count}</span>
          )}
        </button>
      ))}
    </div>
  )
}
