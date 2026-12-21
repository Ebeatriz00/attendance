import { Alert } from '../../shared/ui/Alert'
import { Button } from '../../shared/ui/Button'
import { formatTime, formatWorkDate } from '../attendance/time'
import { useReview, type PendingReview } from './api'

const distance = (meters: number | null, radius: number) =>
  meters === null ? '—' : `${meters.toLocaleString('es-PE')} m${meters > radius ? ' (fuera)' : ''}`

export function ReviewList({ reviews }: { reviews: PendingReview[] }) {
  const review = useReview()

  if (reviews.length === 0)
    return <p className="text-sm text-slate-500">No hay marcas pendientes de revisión.</p>

  return (
    <ul className="flex flex-col gap-3">
      {review.error && <Alert>{review.error.message}</Alert>}
      {reviews.map((r) => (
        <li
          key={r.id}
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-white p-4 ring-1 ring-slate-200"
        >
          <div>
            <p className="font-medium">
              {r.fullName} · <span className="capitalize">{formatWorkDate(r.workDate)}</span>
            </p>
            <p className="text-sm text-slate-600">
              {r.siteName} (radio {r.radiusMeters} m) · Entrada {formatTime(r.checkInAt)} a{' '}
              {distance(r.checkInDistanceMeters, r.radiusMeters)} · Salida{' '}
              {formatTime(r.checkOutAt)} a {distance(r.checkOutDistanceMeters, r.radiusMeters)}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              disabled={review.isPending}
              onClick={() => review.mutate({ id: r.id, approve: false })}
            >
              Rechazar
            </Button>
            <Button
              disabled={review.isPending}
              onClick={() => review.mutate({ id: r.id, approve: true })}
            >
              Aprobar
            </Button>
          </div>
        </li>
      ))}
    </ul>
  )
}
