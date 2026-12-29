import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { createTestApp } from './testApp.js'

const atOffice = { latitude: -12.12112, longitude: -77.02971, accuracyMeters: 12 }
const farAway = { latitude: -12.0464, longitude: -77.0428, accuracyMeters: 12 }

let ctx: Awaited<ReturnType<typeof createTestApp>>
let worker: string
let supervisor: string

beforeAll(async () => {
  ctx = await createTestApp(new Date('2026-12-01T08:05:00-05:00'))
  await signIn()
})

afterAll(() => ctx.close())

async function signIn() {
  worker = await ctx.tokenFor('user@demo.com')
  supervisor = await ctx.tokenFor('approver@demo.com')
}

async function travelTo(date: Date) {
  ctx.clock.now = date
  await signIn()
}

describe('auth', () => {
  it('rejects wrong credentials', async () => {
    await ctx.api
      .post('/api/auth/login')
      .send({ email: 'user@demo.com', password: 'nope' })
      .expect(401)
  })

  it('validates the login body', async () => {
    const response = await ctx.api.post('/api/auth/login').send({ email: 'x' }).expect(400)

    expect(Object.keys(response.body.errors)).toEqual(['email', 'password'])
  })

  it('requires a token', async () => {
    await ctx.api.get('/api/attendance/me').expect(401)
  })

  it('returns the current user with the assigned site', async () => {
    const response = await ctx.api.get('/api/users/me').set('Authorization', worker).expect(200)

    expect(response.body).toMatchObject({ role: 'worker', site: { name: 'Oficina Central' } })
  })
})

describe('marking attendance', () => {
  it('rejects imprecise GPS and invalid coordinates', async () => {
    await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send({ ...atOffice, accuracyMeters: 400 })
      .expect(422)
    await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send({ ...atOffice, latitude: 120 })
      .expect(400)
  })

  it('checks in, checks out and blocks a third mark', async () => {
    const checkIn = await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send(atOffice)
      .expect(200)
    await travelTo(new Date('2026-12-01T17:35:00-05:00'))
    const checkOut = await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send(atOffice)
      .expect(200)
    const third = await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send(atOffice)
      .expect(422)

    expect(checkIn.body).toMatchObject({
      action: 'check_in',
      shift: { lateMinutes: 0, reviewStatus: 'not_required' },
    })
    expect(checkOut.body).toMatchObject({ action: 'check_out', shift: { workedMinutes: 570 } })
    expect(third.body.detail).toContain('Ya completaste')
  })

  it('lists the worker history', async () => {
    const response = await ctx.api
      .get('/api/attendance/me')
      .set('Authorization', worker)
      .expect(200)

    expect(response.body[0].workDate).toBe('2026-12-01')
  })

  it('only workers can mark', async () => {
    await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', supervisor)
      .send(atOffice)
      .expect(403)
  })
})

describe('demo data', () => {
  it('fills the following days and closes the shifts left open', async () => {
    await ctx.seedAgain(new Date('2026-12-01T21:00:00-05:00'))
    await ctx.seedAgain(new Date('2026-12-05T12:00:00-05:00'))
    await ctx.seedAgain(new Date('2026-12-05T12:00:00-05:00'))
    const rows = await ctx.demoShifts()

    expect(rows.filter((r) => r.workDate === '2026-12-05').length).toBeGreaterThan(4)
    expect(rows.filter((r) => r.workDate < '2026-12-05').every((r) => r.checkOutAt)).toBe(true)
    expect(rows.every((r) => r.checkInAt <= new Date('2026-12-05T12:00:00-05:00'))).toBe(true)
  })
})

describe('supervision', () => {
  it('shows the daily board only to supervisors', async () => {
    await ctx.api.get('/api/attendance/today').set('Authorization', worker).expect(403)
    const response = await ctx.api
      .get('/api/attendance/today')
      .set('Authorization', supervisor)
      .expect(200)

    expect(response.body.summary.workers).toBe(9)
    expect(response.body.rows[0]).toHaveProperty('status')
  })

  it('reviews out-of-zone marks once', async () => {
    await travelTo(new Date('2026-12-02T08:00:00-05:00'))
    const mark = await ctx.api
      .post('/api/attendance/mark')
      .set('Authorization', worker)
      .send(farAway)
      .expect(200)
    const pending = await ctx.api
      .get('/api/attendance/reviews')
      .set('Authorization', supervisor)
      .expect(200)

    const approved = await ctx.api
      .post(`/api/attendance/reviews/${mark.body.shift.id}`)
      .set('Authorization', supervisor)
      .send({ approve: true, note: 'Visita a cliente' })
      .expect(200)
    await ctx.api
      .post(`/api/attendance/reviews/${mark.body.shift.id}`)
      .set('Authorization', supervisor)
      .send({ approve: false })
      .expect(422)

    expect(pending.body.map((s: { id: string }) => s.id)).toContain(mark.body.shift.id)
    expect(approved.body.reviewStatus).toBe('approved')
  })
})
