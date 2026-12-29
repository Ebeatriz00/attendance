import { cn } from '../../../shared/ui/cn'
import { parseClock } from '../time'
import type { Shift, Site } from '../types'
import { hoursIn, percentAt, shiftMinutes, type DayRange } from './range'

type DayTrackProps = {
  shift: Shift | null
  site: Site | undefined
  range: DayRange
  now: Date | null
}

export function DayTrack({ shift, site, range, now }: DayTrackProps) {
  const between = (from: number, to: number) => ({
    left: `${percentAt(range, from)}%`,
    width: `${percentAt(range, to) - percentAt(range, from)}%`,
  })
  const start = site && parseClock(site.shiftStart)
  const limit = site && start !== undefined ? start + site.toleranceMinutes : undefined
  const span = shift && shiftMinutes(shift, now)
  const outside =
    span && site
      ? [
          { mark: 'in', at: span.start, distance: shift.checkInDistanceMeters },
          { mark: 'out', at: span.end, distance: shift.checkOutDistanceMeters ?? 0 },
        ].filter(({ distance }) => distance > site.radiusMeters)
      : []

  return (
    <div aria-hidden className="relative h-9">
      {hoursIn(range, 2).map((minutes) => (
        <span
          key={minutes}
          className="absolute inset-y-0 border-l border-line"
          style={{ left: `${percentAt(range, minutes)}%` }}
        />
      ))}
      {start !== undefined && (
        <span
          className="absolute inset-y-0 border-l-2 border-dashed border-muted"
          style={{ left: `${percentAt(range, start)}%` }}
        />
      )}
      {span && limit !== undefined && shift.lateMinutes > 0 && (
        <span className="absolute inset-y-3 bg-late" style={between(limit, span.start)} />
      )}
      {span && (
        <span
          className={cn(
            'absolute inset-y-1.5 min-w-2',
            shift.checkOutAt ? 'rounded-md bg-brand-500' : 'rounded-l-md bg-accent-600',
          )}
          style={between(span.start, span.end)}
        />
      )}
      {outside.map(({ mark, at }) => (
        <span
          key={mark}
          className="absolute top-1/2 size-5 -translate-1/2 rotate-45 rounded border-2 border-ink bg-sign"
          style={{ left: `${percentAt(range, at)}%` }}
        />
      ))}
      {!shift && (
        <span
          className="absolute inset-y-1.5 rounded-md border-2 border-dashed border-line"
          style={between(start ?? range.start, range.end)}
        />
      )}
    </div>
  )
}
