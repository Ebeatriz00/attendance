import { ReviewList } from '../features/supervision/ReviewList'
import { usePendingReviews } from '../features/supervision/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function ReviewsPage() {
  const reviews = usePendingReviews()

  return (
    <>
      <PageHeader title="Por revisar" description="Marcas hechas fuera de la zona de la sede." />
      <QueryState query={reviews}>{(data) => <ReviewList reviews={data} />}</QueryState>
    </>
  )
}
