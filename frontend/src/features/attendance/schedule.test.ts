import { expect, it } from 'vitest'
import { arrivalMessage } from './schedule'

const schedule = { shiftStart: '08:00:00', toleranceMinutes: 10 }

it.each([
  [479, 'Tu entrada es a las 08:00'],
  [480, 'Llegas a tiempo si marcas hasta las 08:10'],
  [490, 'Llegas a tiempo si marcas hasta las 08:10'],
  [491, 'Tardanza de 1 min si marcas ahora'],
  [711, 'Tardanza de 3 h 41 min si marcas ahora'],
])('explains arriving at minute %i', (minutes, message) => {
  expect(arrivalMessage(minutes, schedule)).toBe(message)
})
