import { cn } from '../../shared/ui/cn'
import { DayTrack } from '../attendance/timeline/DayTrack'
import { HourAxis } from '../attendance/timeline/HourAxis'
import { dayRange, percentAt } from '../attendance/timeline/range'
import { formatLateness, formatTime, minutesOfDay } from '../attendance/time'
import type { Site } from '../attendance/types'
import type { BoardRow } from './api'
import { groupBySite } from './filterRows'

type TeamTimelineProps = {
  rows: BoardRow[]
  sites: Site[]
  now: Date
  onOpen: (userId: string) => void
}

const layout = 'sm:grid sm:grid-cols-[12rem_1fr] sm:items-center sm:gap-6'

const arrivalText = ({ shift }: BoardRow) => {
  if (!shift) return 'Sin marca'
  const late = shift.lateMinutes > 0 ? `, ${formatLateness(shift.lateMinutes)} tarde` : ''
  return `${formatTime(shift.checkInAt)}${late}`
}

export function TeamTimeline({ rows, sites, now, onOpen }: TeamTimelineProps) {
  const range = dayRange(
    rows.flatMap(({ shift }) => shift ?? []),
    sites,
    now,
  )

  return (
    <div className="rounded-panel border border-line bg-surface px-4 py-5 sm:px-6">
      <div className={layout}>
        <span className="hidden sm:block" />
        <div className="relative pb-5">
          <HourAxis range={range} />
          <span
            aria-hidden
            className="absolute bottom-0 z-10 -translate-x-1/2 translate-y-1 rounded bg-ink px-2 py-0.5 text-xs font-bold whitespace-nowrap text-white"
            style={{ left: `${percentAt(range, minutesOfDay(now))}%` }}
          >
            {formatTime(now.toISOString())}
          </span>
        </div>
      </div>
      {groupBySite(rows).map((group) => {
        const site = sites.find(({ name }) => name === group.siteName)
        return (
          <section key={group.siteName} className="mt-4">
            <h2 className="border-b border-line pb-2 font-bold">
              {group.siteName ?? 'Sin sede'}
              {site && (
                <span className="ml-2 text-sm font-normal text-muted">
                  entrada {site.shiftStart.slice(0, 5)}, tolerancia {site.toleranceMinutes} min
                </span>
              )}
            </h2>
            <ul>
              {group.rows.map((row) => (
                <li key={row.userId}>
                  <button
                    type="button"
                    onClick={() => onOpen(row.userId)}
                    className={`-mx-2 w-[calc(100%+1rem)] rounded-control px-2 py-1.5 text-left hover:bg-accent-50 ${layout}`}
                  >
                    <span className="flex justify-between gap-3 sm:block">
                      <span className="font-semibold">{row.fullName}</span>
                      <span
                        className={cn(
                          'block text-sm tabular-nums',
                          row.shift && row.shift.lateMinutes === 0
                            ? 'text-muted'
                            : 'text-amber-900',
                        )}
                      >
                        {arrivalText(row)}
                      </span>
                    </span>
                    <span className="relative block">
                      <DayTrack shift={row.shift} site={site} range={range} now={now} />
                      <span
                        aria-hidden
                        className="absolute -inset-y-1.5 border-l-2 border-ink"
                        style={{ left: `${percentAt(range, minutesOfDay(now))}%` }}
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
