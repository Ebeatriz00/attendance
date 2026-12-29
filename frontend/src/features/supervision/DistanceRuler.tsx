import { cn } from '../../shared/ui/cn'
import { formatTime } from '../attendance/time'
import type { Shift } from '../attendance/types'

type DistanceRulerProps = { shift: Shift; radius: number }

const HEADROOM = 1.15

export function DistanceRuler({ shift, radius }: DistanceRulerProps) {
  const marks = [
    { label: 'Entrada', at: shift.checkInAt, distance: shift.checkInDistanceMeters },
    { label: 'Salida', at: shift.checkOutAt, distance: shift.checkOutDistanceMeters },
  ].flatMap(({ distance, ...mark }) => (distance === null ? [] : [{ ...mark, distance }]))
  const reach = Math.max(radius * 2, ...marks.map(({ distance }) => distance)) * HEADROOM
  const percent = (meters: number) => `${(meters / reach) * 100}%`

  return (
    <div>
      <div aria-hidden className="relative h-10 overflow-hidden rounded-control bg-canvas">
        <span className="absolute inset-y-0 left-0 bg-sign" style={{ width: percent(radius) }} />
        {marks.map(({ label, distance }) => (
          <span
            key={label}
            className={cn(
              'absolute top-1/2 size-5 -translate-1/2 rounded-full border-2 border-white',
              distance > radius ? 'bg-red-700' : 'bg-brand-500',
            )}
            style={{ left: `max(0.75rem, ${percent(distance)})` }}
          />
        ))}
      </div>
      <p className="mt-1 text-sm text-muted">En amarillo, la zona permitida de {radius} m.</p>
      <dl className="mt-3 grid grid-cols-2 gap-4">
        {marks.map(({ label, at, distance }) => (
          <div key={label}>
            <dt className="text-sm text-muted">
              {label} {formatTime(at)}
            </dt>
            <dd
              className={cn('text-xl font-bold tabular-nums', distance > radius && 'text-red-700')}
            >
              {distance.toLocaleString('es-PE')} m
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
