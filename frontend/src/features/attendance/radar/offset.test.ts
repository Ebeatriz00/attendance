import { expect, it } from 'vitest'
import { distanceOf, limitTo, offsetOf, positionAt } from './offset'

const site = { latitude: -12.1211, longitude: -77.0297 }

it('turns a point on the radar into coordinates and back', () => {
  const offset = offsetOf(site, positionAt(site, { east: 120, north: -80 }))

  expect(offset.east).toBeCloseTo(120, 3)
  expect(offset.north).toBeCloseTo(-80, 3)
})

it('measures a known distance', () => {
  expect(distanceOf(offsetOf(site, { latitude: -12.0464, longitude: -77.0428 }))).toBeGreaterThan(
    8300,
  )
  expect(distanceOf({ east: 30, north: 40 })).toBe(50)
})

it('keeps far positions on the edge, in the same direction', () => {
  expect(limitTo({ east: 300, north: 400 }, 50)).toEqual({ east: 30, north: 40 })
  expect(limitTo({ east: 3, north: 4 }, 50)).toEqual({ east: 3, north: 4 })
})
