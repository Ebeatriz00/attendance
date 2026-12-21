import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen } from '@testing-library/react'
import { expect, it } from 'vitest'
import type { Shift } from '../types'
import { MarkPanel } from './MarkPanel'

const shift: Shift = {
  id: '1',
  workDate: '2026-12-01',
  checkInAt: '2026-12-01T13:02:00Z',
  checkOutAt: null,
  workedMinutes: null,
  lateMinutes: 0,
  checkInDistanceMeters: 12,
  checkOutDistanceMeters: null,
  reviewStatus: 'not_required',
}

const renderPanel = (today?: Shift) =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <MarkPanel today={today} />
    </QueryClientProvider>,
  )

it.each([
  [undefined, 'Marcar entrada', false],
  [shift, 'Marcar salida', false],
  [{ ...shift, checkOutAt: '2026-12-01T22:30:00Z' }, 'Jornada completa', true],
])('shows the next action for the day', (today, label, disabled) => {
  renderPanel(today)

  const button = screen.getByRole('button', { name: label })
  expect(button.hasAttribute('disabled')).toBe(disabled)
})
