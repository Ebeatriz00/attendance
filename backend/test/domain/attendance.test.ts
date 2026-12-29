import { describe, expect, it } from 'vitest'
import {
  checkIn,
  checkOut,
  dayStatus,
  review,
  workedMinutes,
  type Position,
  type Site,
} from '../../src/domain/attendance.js'
import { DomainError } from '../../src/domain/errors.js'
import { distanceInMeters } from '../../src/domain/geo.js'

const site: Site = {
  latitude: -12.1211,
  longitude: -77.0297,
  radiusMeters: 150,
  shiftStart: '08:00',
  toleranceMinutes: 10,
}
const atSite: Position = { latitude: -12.1212, longitude: -77.0298, accuracyMeters: 15 }
const farAway: Position = { latitude: -12.0464, longitude: -77.0428, accuracyMeters: 15 }
const lima = (time: string) => new Date(`2026-12-01T${time}:00-05:00`)

describe('distanceInMeters', () => {
  it('measures distances between coordinates', () => {
    expect(distanceInMeters(site, farAway)).toBeGreaterThan(8_000)
    expect(distanceInMeters(site, atSite)).toBeLessThan(20)
  })
})

describe('checkIn', () => {
  it('is on time within the tolerance', () => {
    const shift = checkIn(site, atSite, lima('08:09'), null)

    expect(shift).toMatchObject({
      workDate: '2026-12-01',
      lateMinutes: 0,
      reviewStatus: 'not_required',
    })
  })

  it('counts late minutes after the tolerance', () => {
    expect(checkIn(site, atSite, lima('08:25'), null).lateMinutes).toBe(15)
  })

  it('uses the Lima work date for marks near midnight UTC', () => {
    expect(checkIn(site, atSite, new Date('2026-12-02T03:00:00Z'), null).workDate).toBe(
      '2026-12-01',
    )
  })

  it('flags marks outside the site radius for review', () => {
    expect(checkIn(site, farAway, lima('08:00'), null).reviewStatus).toBe('pending')
  })

  it('rejects imprecise GPS readings', () => {
    expect(() => checkIn(site, { ...atSite, accuracyMeters: 500 }, lima('08:00'), null)).toThrow(
      DomainError,
    )
  })

  it('rejects a second check-in on the same day', () => {
    const shift = checkIn(site, atSite, lima('08:00'), null)

    expect(() => checkIn(site, atSite, lima('09:00'), shift)).toThrow('Ya marcaste tu entrada')
  })
})

describe('checkOut', () => {
  it('closes the shift and computes worked minutes', () => {
    const shift = checkOut(site, atSite, lima('17:30'), checkIn(site, atSite, lima('08:00'), null))

    expect(workedMinutes(shift)).toBe(570)
    expect(dayStatus(shift)).toBe('done')
  })

  it('sends the shift to review when leaving from outside the zone', () => {
    const shift = checkOut(site, farAway, lima('17:00'), checkIn(site, atSite, lima('08:00'), null))

    expect(shift.reviewStatus).toBe('pending')
  })

  it('cannot close a shift twice', () => {
    const done = checkOut(site, atSite, lima('17:00'), checkIn(site, atSite, lima('08:00'), null))

    expect(() => checkOut(site, atSite, lima('18:00'), done)).toThrow(DomainError)
  })
})

describe('review', () => {
  it('approves pending shifts only', () => {
    const pending = checkIn(site, farAway, lima('08:00'), null)

    expect(review(pending, true).reviewStatus).toBe('approved')
    expect(() => review(checkIn(site, atSite, lima('08:00'), null), true)).toThrow(DomainError)
  })
})

describe('dayStatus', () => {
  it('reports absent, working and done', () => {
    const shift = checkIn(site, atSite, lima('08:00'), null)

    expect([dayStatus(null), dayStatus(shift)]).toEqual(['absent', 'working'])
  })
})
