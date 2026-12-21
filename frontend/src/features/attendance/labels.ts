import type { ReviewStatus } from './types'

export const reviewLabels: Record<ReviewStatus, string> = {
  not_required: 'En zona',
  pending: 'Fuera de zona · por revisar',
  approved: 'Fuera de zona · aprobado',
  rejected: 'Fuera de zona · rechazado',
}

export const reviewTones = {
  not_required: 'success',
  pending: 'info',
  approved: 'neutral',
  rejected: 'neutral',
} as const
