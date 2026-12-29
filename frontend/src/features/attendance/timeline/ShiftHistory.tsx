import { Badge } from '../../../shared/ui/Badge'
import { reviewLabels, reviewTones } from '../labels'
import { formatDuration, formatLateness, formatTime, formatWorkDate } from '../time'
import type { Shift, Site } from '../types'
import { DayTrack } from './DayTrack'
import { HourAxis } from './HourAxis'
import { dayRange } from './range'

type ShiftHistoryProps = { shifts: Shift[]; site: Site; now: Date }

const layout = 'sm:grid sm:grid-cols-[8rem_1fr_11rem] sm:items-center sm:gap-6'

export function ShiftHistory({ shifts, site, now }: ShiftHistoryProps) {
  const today = shifts.filter(({ checkOutAt }) => !checkOutAt)
  const range = dayRange(shifts, [site], today.length > 0 ? now : null)

  return (
    <div className="rounded-panel border border-line bg-surface p-4 sm:p-6">
      <div className={layout}>
        <span className="hidden sm:block" />
        <HourAxis range={range} />
      </div>
      <ul className="divide-y divide-line">
        {shifts.map((shift) => (
          <li key={shift.id} className={`py-3 ${layout}`}>
            <p className="font-semibold first-letter:capitalize">
              {formatWorkDate(shift.workDate)}
              <span className="block text-sm font-normal text-muted tabular-nums">
                {formatTime(shift.checkInAt)} a {formatTime(shift.checkOutAt)}
              </span>
            </p>
            <DayTrack shift={shift} site={site} range={range} now={now} />
            <p className="flex flex-wrap items-center justify-between gap-2 text-sm sm:justify-end">
              <span className="font-semibold tabular-nums">
                {shift.checkOutAt ? formatDuration(shift.workedMinutes) : 'En curso'}
              </span>
              {shift.lateMinutes > 0 && (
                <Badge tone="warning">{formatLateness(shift.lateMinutes)} tarde</Badge>
              )}
              {shift.reviewStatus !== 'not_required' && (
                <Badge tone={reviewTones[shift.reviewStatus]}>
                  {reviewLabels[shift.reviewStatus]}
                </Badge>
              )}
            </p>
          </li>
        ))}
      </ul>
    </div>
  )
}
