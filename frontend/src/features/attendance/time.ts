const TIME_ZONE = 'America/Lima'

const time = new Intl.DateTimeFormat('es-PE', {
  timeZone: TIME_ZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})
const day = new Intl.DateTimeFormat('es-PE', {
  timeZone: 'UTC',
  weekday: 'short',
  day: '2-digit',
  month: 'short',
})
const isoDate = new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE })

export const formatTime = (value: string | null) => (value ? time.format(new Date(value)) : '—')
export const formatWorkDate = (value: string) => day.format(new Date(value))
export const todayInLima = () => isoDate.format(new Date())

export const formatDuration = (minutes: number | null) =>
  minutes === null
    ? '—'
    : `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`
