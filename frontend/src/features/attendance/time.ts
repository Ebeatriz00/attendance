const TIME_ZONE = 'America/Lima'

const time = new Intl.DateTimeFormat('es-PE', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const clock = new Intl.DateTimeFormat('es-PE', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hourCycle: 'h23',
})
const day = new Intl.DateTimeFormat('es-PE', {
  timeZone: 'UTC',
  weekday: 'short',
  day: '2-digit',
  month: 'short',
})
const longDay = new Intl.DateTimeFormat('es-PE', {
  timeZone: 'UTC',
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
const isoDate = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })

export const formatTime = (value: string | null) => (value ? time.format(new Date(value)) : '—')
export const formatClock = (value: Date) => clock.format(value)
export const formatWorkDate = (value: string) => day.format(new Date(value))
export const formatLongDate = (value: string) => longDay.format(new Date(value))
export const todayInLima = () => isoDate.format(new Date())

export const formatDuration = (minutes: number | null) =>
  minutes === null
    ? '—'
    : `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`

export const formatLateness = (minutes: number) =>
  minutes < 60 ? `${minutes} min` : formatDuration(minutes)

export const parseClock = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number)
  return hours * 60 + minutes
}

export const formatMinutes = (minutes: number) =>
  `${String(Math.floor(minutes / 60) % 24).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`

export const minutesOfDay = (value: string | Date) => parseClock(time.format(new Date(value)))

export const minutesBetween = (from: string, to: Date) =>
  Math.max(0, Math.floor((to.getTime() - Date.parse(from)) / 60_000))
