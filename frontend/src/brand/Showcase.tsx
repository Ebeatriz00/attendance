const people = [
  { x: 235, y: 118 },
  { x: 330, y: 190 },
  { x: 268, y: 208 },
]

export function Showcase() {
  return (
    <svg viewBox="0 0 600 300" aria-hidden="true" className="w-full max-w-2xl">
      {[150, 215, 280].map((radius) => (
        <circle
          key={radius}
          cx="290"
          cy="155"
          r={radius}
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.25"
        />
      ))}
      <circle
        cx="290"
        cy="155"
        r="95"
        fill="#ffc800"
        className="origin-center animate-beacon [transform-box:fill-box]"
      />
      <circle cx="290" cy="155" r="95" fill="#ffc800" />
      <path
        d="M290 135v20l14 9"
        fill="none"
        stroke="#1b1a4b"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <circle cx="290" cy="155" r="34" fill="none" stroke="#1b1a4b" strokeWidth="6" />
      {people.map(({ x, y }) => (
        <circle key={x} cx={x} cy={y} r="11" fill="#1b1a4b" stroke="#ffffff" strokeWidth="3" />
      ))}
      <circle cx="492" cy="78" r="13" fill="#23226b" stroke="#ffffff" strokeWidth="4" />
      <path
        d="M476 85 384 126"
        stroke="#ffffff"
        strokeWidth="3"
        strokeDasharray="2 8"
        strokeLinecap="round"
      />
    </svg>
  )
}
