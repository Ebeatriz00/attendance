import { checkIn, checkOut, type Position, type Site } from '../../domain/attendance.js'
import { hashPassword } from '../auth/password.js'
import type { Database } from './client.js'
import { shifts, sites, users, type Role } from './schema.js'

export const DEMO_PASSWORD = 'Demo123!'
const HISTORY_DAYS = 14

const demoSites = [
  {
    name: 'Oficina Central',
    address: 'Av. Ejemplo 123, Miraflores',
    latitude: -12.1211,
    longitude: -77.0297,
    radiusMeters: 150,
    shiftStart: '08:00',
    toleranceMinutes: 10,
  },
  {
    name: 'Almacén Este',
    address: 'Calle Demo 456, Ate',
    latitude: -12.045,
    longitude: -76.938,
    radiusMeters: 250,
    shiftStart: '07:00',
    toleranceMinutes: 5,
  },
]

const workers = [
  ['Lucía Ramos', 0],
  ['Diego Flores', 0],
  ['María Chávez', 0],
  ['Renato Silva', 0],
  ['Valeria Ríos', 0],
  ['Kevin Mendoza', 1],
  ['Andrea López', 1],
  ['Hugo Salazar', 1],
  ['Paola Gutiérrez', 1],
] as const

export async function seed(db: Database, now: Date) {
  if (await db.query.users.findFirst()) return

  const passwordHash = await hashPassword(DEMO_PASSWORD)
  const insertedSites = await db.insert(sites).values(demoSites).returning()
  const user = (email: string, fullName: string, role: Role, siteId: string | null = null) => ({
    email,
    fullName,
    role,
    passwordHash,
    siteId,
  })

  const staff = await db
    .insert(users)
    .values([
      user('admin@demo.com', 'Ana Torres', 'admin'),
      user('approver@demo.com', 'Pedro Salas', 'supervisor'),
      ...workers.map(([name, site], i) =>
        user(
          i === 0 ? 'user@demo.com' : `worker${i}@demo.com`,
          name,
          'worker',
          insertedSites[site].id,
        ),
      ),
    ])
    .returning()

  const random = mulberry32(42)
  const rows = staff
    .filter((u) => u.role === 'worker' && u.email !== 'user@demo.com')
    .flatMap((worker) => {
      const siteRow = insertedSites.find((s) => s.id === worker.siteId)!
      const site: Site = { ...siteRow, shiftStart: `${siteRow.shiftStart}` }
      return Array.from({ length: HISTORY_DAYS }, (_, back) => back)
        .filter((back) => random() > 0.08 && !isWeekend(daysAgo(now, back)))
        .map((back) =>
          simulateShift(site, siteRow.id, worker.id, daysAgo(now, back), back === 0, random),
        )
    })

  if (rows.length > 0) await db.insert(shifts).values(rows)
}

function simulateShift(
  site: Site,
  siteId: string,
  userId: string,
  day: Date,
  isToday: boolean,
  random: () => number,
) {
  const [hours, minutes] = site.shiftStart.split(':').map(Number)
  const arrival = limaTime(day, hours, minutes - 15 + Math.floor(random() * 35))
  const inside = random() > 0.1
  const position = jitter(site, inside, random)
  const exit = jitter(site, true, random)
  const checkedIn = checkIn(site, position, arrival, null)
  const shift = isToday
    ? checkedIn
    : checkOut(site, exit, new Date(arrival.getTime() + (8.5 + random()) * 3_600_000), checkedIn)

  return {
    ...shift,
    userId,
    siteId,
    checkInLatitude: position.latitude,
    checkInLongitude: position.longitude,
    checkOutLatitude: shift.checkOutAt ? exit.latitude : null,
    checkOutLongitude: shift.checkOutAt ? exit.longitude : null,
  }
}

const jitter = (site: Site, inside: boolean, random: () => number): Position => {
  const offset = inside ? 0.0005 : 0.02
  return {
    latitude: site.latitude + (random() - 0.5) * offset,
    longitude: site.longitude + (random() - 0.5) * offset,
    accuracyMeters: 10 + random() * 30,
  }
}

const daysAgo = (now: Date, days: number) => new Date(now.getTime() - days * 86_400_000)
const isWeekend = (day: Date) =>
  [0, 6].includes(new Date(day.getTime() - 5 * 3_600_000).getUTCDay())

const limaTime = (day: Date, hours: number, minutes: number) => {
  const local = new Date(day.getTime() - 5 * 3_600_000)
  return new Date(
    Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate(), hours + 5, minutes),
  )
}

function mulberry32(seed: number) {
  return () => {
    seed |= 0
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4_294_967_296
  }
}
