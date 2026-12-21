import { ReviewList } from '../features/supervision/ReviewList'
import { usePendingReviews } from '../features/supervision/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function ReviewsPage() {
  const reviews = usePendingReviews()

  return (
    <>
      <PageHeader
        title="Marcas por revisar"
        description="Marcas realizadas fuera del radio de la sede."
      />
      <QueryState query={reviews}>{(data) => <ReviewList reviews={data} />}</QueryState>
    </>
  )
}
