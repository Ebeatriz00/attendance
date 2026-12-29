import { MapPinCheck } from 'lucide-react'
import { EmptyState } from '../../shared/ui/EmptyState'
import { formatWorkDate } from '../attendance/time'
import type { PendingReview } from './api'
import { DistanceRuler } from './DistanceRuler'
import { ReviewActions } from './ReviewActions'

export function ReviewList({ reviews }: { reviews: PendingReview[] }) {
  if (reviews.length === 0)
    return (
      <EmptyState
        icon={MapPinCheck}
        title="No hay marcas por revisar"
        description="Aquí aparecen las marcas hechas fuera de la zona de cada sede."
      />
    )

  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
      {reviews.map((review) => (
        <li
          key={review.id}
          className="flex flex-col justify-between gap-5 rounded-panel border border-line bg-surface p-5"
        >
          <div>
            <h2 className="text-lg font-bold">{review.fullName}</h2>
            <p className="mb-4 text-sm text-muted">
              {review.siteName}, {formatWorkDate(review.workDate)}
            </p>
            <DistanceRuler shift={review} radius={review.radiusMeters} />
          </div>
          <ReviewActions shiftId={review.id} />
        </li>
      ))}
    </ul>
  )
}
