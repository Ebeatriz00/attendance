import type { ReviewStatus } from './types'

export const reviewLabels: Record<ReviewStatus, string> = {
  not_required: 'En zona',
  pending: 'Por revisar',
  approved: 'Aprobada',
  rejected: 'Rechazada',
}

export const reviewTones = {
  not_required: 'success',
  pending: 'warning',
  approved: 'neutral',
  rejected: 'danger',
} as const
