import type { Offset } from './offset'

type RadarRingsProps = { radius: number; reach: number; offset: Offset; inside: boolean }

export function RadarRings({ radius, reach, offset, inside }: RadarRingsProps) {
  const text = reach / 17

  return (
    <svg
      viewBox={`${-reach} ${-reach} ${reach * 2} ${reach * 2}`}
      aria-hidden="true"
      className="absolute inset-0"
    >
      <path
        d={`M${-reach} 0H${reach}M0 ${-reach}V${reach}`}
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth={reach / 300}
      />
      {[2, 2.6].map((factor) => (
        <g key={factor}>
          <circle
            r={radius * factor}
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.3"
            strokeWidth={reach / 250}
          />
          <text
            y={-radius * factor + text * 1.3}
            textAnchor="middle"
            fontSize={text}
            fill="#ffffff"
          >
            {Math.round(radius * factor)} m
          </text>
        </g>
      ))}
      {inside && (
        <circle
          r={radius}
          fill="#ffc800"
          className="origin-center animate-beacon [transform-box:fill-box]"
        />
      )}
      <circle r={radius} fill="#ffc800" />
      <text y={radius * 0.68} textAnchor="middle" fontSize={text} fontWeight="700" fill="#1b1a4b">
        Zona de {radius} m
      </text>
      <line
        x2={offset.east}
        y2={-offset.north}
        stroke={inside ? '#1b1a4b' : '#ffffff'}
        strokeWidth={reach / 120}
        strokeDasharray={`${reach / 60} ${reach / 40}`}
        strokeLinecap="round"
      />
      <rect
        x={-reach / 22}
        y={-reach / 22}
        width={reach / 11}
        height={reach / 11}
        rx={reach / 70}
        fill="#1b1a4b"
        transform="rotate(45)"
      />
    </svg>
  )
}
