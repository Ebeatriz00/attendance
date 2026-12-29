import type { Position, Site } from '../types'

export type Offset = { east: number; north: number }

const METERS_PER_DEGREE = (6_371_000 * Math.PI) / 180
const SIMULATED_ACCURACY = 10

export const MAX_ACCURACY_METERS = 100

type Centre = Pick<Site, 'latitude' | 'longitude'>

const longitudeScale = (centre: Centre) =>
  METERS_PER_DEGREE * Math.cos((centre.latitude * Math.PI) / 180)

export const offsetOf = (centre: Centre, position: Centre): Offset => ({
  east: (position.longitude - centre.longitude) * longitudeScale(centre),
  north: (position.latitude - centre.latitude) * METERS_PER_DEGREE,
})

export const positionAt = (centre: Centre, { east, north }: Offset): Position => ({
  latitude: centre.latitude + north / METERS_PER_DEGREE,
  longitude: centre.longitude + east / longitudeScale(centre),
  accuracyMeters: SIMULATED_ACCURACY,
})

export const distanceOf = ({ east, north }: Offset) => Math.round(Math.hypot(east, north))

export const limitTo = (offset: Offset, reach: number): Offset => {
  const distance = Math.hypot(offset.east, offset.north)
  if (distance <= reach) return offset
  return { east: (offset.east * reach) / distance, north: (offset.north * reach) / distance }
}
