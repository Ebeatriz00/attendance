export const TIME_ZONE = 'America/Lima'

const parts = new Intl.DateTimeFormat('en-CA', {
  timeZone: TIME_ZONE,
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
})

export function toLocal(instant: Date): { date: string; minutesOfDay: number } {
  const p = Object.fromEntries(parts.formatToParts(instant).map((part) => [part.type, part.value]))
  return {
    date: `${p.year}-${p.month}-${p.day}`,
    minutesOfDay: Number(p.hour) * 60 + Number(p.minute),
  }
}

export function parseClock(clock: string): number {
  const [hours, minutes] = clock.split(':').map(Number)
  return hours * 60 + minutes
}
