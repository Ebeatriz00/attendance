import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Alert } from './Alert'
import { Button } from './Button'
import { SkeletonRows } from './Skeleton'

type QueryStateProps<T> = {
  query: UseQueryResult<T>
  skeleton?: ReactNode
  children: (data: T) => ReactNode
}

export function QueryState<T>({
  query,
  skeleton = <SkeletonRows />,
  children,
}: QueryStateProps<T>) {
  if (query.isPending)
    return (
      <div role="status">
        <span className="sr-only">Cargando…</span>
        {skeleton}
      </div>
    )

  if (query.isError)
    return (
      <div className="flex flex-col items-start gap-3">
        <Alert>{query.error.message}</Alert>
        <Button variant="secondary" loading={query.isFetching} onClick={() => query.refetch()}>
          Reintentar
        </Button>
      </div>
    )

  return children(query.data)
}
