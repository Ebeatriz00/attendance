import { expect, it } from 'vitest'
import { formatDuration, formatTime } from './time'

it('formats durations in hours and minutes', () => {
  expect(formatDuration(570)).toBe('9 h 30 min')
  expect(formatDuration(null)).toBe('—')
})

it('shows times in Lima', () => {
  expect(formatTime('2026-12-01T13:05:00Z')).toBe('08:05')
})
