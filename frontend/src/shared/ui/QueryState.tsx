import type { UseQueryResult } from '@tanstack/react-query'
import type { ReactNode } from 'react'
import { Alert } from './Alert'

type QueryStateProps<T> = {
  query: UseQueryResult<T>
  children: (data: T) => ReactNode
}

export function QueryState<T>({ query, children }: QueryStateProps<T>) {
  if (query.isPending) return <p className="py-12 text-center text-sm text-slate-500">Cargando…</p>
  if (query.isError) return <Alert>{query.error.message}</Alert>
  return children(query.data)
}
