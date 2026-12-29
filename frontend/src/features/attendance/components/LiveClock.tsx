import { useNow } from '../../../shared/motion/useNow'
import { arrivalMessage } from '../schedule'
import { formatClock, formatDuration, formatTime, minutesBetween, minutesOfDay } from '../time'
import type { Shift, Site } from '../types'

function dayMessage(now: Date, site: Site, today: Shift | undefined) {
  if (!today) return arrivalMessage(minutesOfDay(now), site)
  if (today.checkOutAt) return `Trabajaste ${formatDuration(today.workedMinutes)}`
  return `Llevas ${formatDuration(minutesBetween(today.checkInAt, now))} desde las ${formatTime(today.checkInAt)}`
}

export function LiveClock({ site, today }: { site: Site; today: Shift | undefined }) {
  const now = useNow(1000)

  return (
    <div>
      <time className="block text-7xl leading-none font-black tracking-tight tabular-nums sm:text-8xl">
        {formatClock(now)}
      </time>
      <p className="mt-3 text-xl font-semibold">{dayMessage(now, site, today)}</p>
    </div>
  )
}
