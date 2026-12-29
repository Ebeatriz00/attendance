import { Alert } from '../../shared/ui/Alert'
import { Button } from '../../shared/ui/Button'
import { useReview } from './api'

export function ReviewActions({ shiftId }: { shiftId: string }) {
  const review = useReview()

  return (
    <div className="flex flex-col gap-3">
      {review.error && <Alert>{review.error.message}</Alert>}
      <div className="flex gap-2">
        <Button
          className="flex-1"
          disabled={review.isPending}
          onClick={() => review.mutate({ id: shiftId, approve: true })}
        >
          Aprobar
        </Button>
        <Button
          variant="secondary"
          className="flex-1"
          disabled={review.isPending}
          onClick={() => review.mutate({ id: shiftId, approve: false })}
        >
          Rechazar
        </Button>
      </div>
    </div>
  )
}
