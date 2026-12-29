import { cn } from '../../../shared/ui/cn'
import { formatMinutes } from '../time'
import { hoursIn, percentAt, type DayRange } from './range'

const STEP_HOURS = 2

export function HourAxis({ range }: { range: DayRange }) {
  return (
    <div aria-hidden className="relative h-6 text-xs text-muted tabular-nums">
      {hoursIn(range, STEP_HOURS).map((minutes, index) => (
        <span
          key={minutes}
          className={cn('absolute -translate-x-1/2', index % 2 === 1 && 'max-sm:hidden')}
          style={{ left: `${percentAt(range, minutes)}%` }}
        >
          {formatMinutes(minutes)}
        </span>
      ))}
    </div>
  )
}
