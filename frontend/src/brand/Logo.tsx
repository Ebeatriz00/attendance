export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <rect x="5" y="5" width="22" height="22" rx="4" transform="rotate(45 16 16)" fill="#ffc800" />
      <path
        d="m10.5 16.5 4 4 7.500-8.500"
        fill="none"
        stroke="#1b1a4b"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
