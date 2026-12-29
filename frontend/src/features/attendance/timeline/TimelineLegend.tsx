const items = [
  { label: 'En jornada', className: 'bg-accent-600' },
  { label: 'Jornada completa', className: 'bg-brand-500' },
  { label: 'Tardanza', className: 'bg-late' },
  { label: 'Fuera de zona', className: 'rotate-45 scale-90 border-2 border-ink bg-sign' },
]

export function TimelineLegend() {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
      {items.map(({ label, className }) => (
        <li key={label} className="flex items-center gap-2">
          <span aria-hidden className={`size-3.5 rounded-sm ${className}`} />
          {label}
        </li>
      ))}
    </ul>
  )
}
