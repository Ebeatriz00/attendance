import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { Shift } from '../attendance/types'

export type BoardRow = {
  userId: string
  fullName: string
  siteName: string | null
  status: 'absent' | 'working' | 'done'
  shift: Shift | null
}

export type Board = {
  date: string
  summary: { workers: number; present: number; late: number; absent: number; pendingReview: number }
  rows: BoardRow[]
}

export type PendingReview = Shift & { fullName: string; siteName: string; radiusMeters: number }

export const useBoard = (siteId: string, enabled = true) =>
  useQuery({
    queryKey: ['board', siteId],
    queryFn: () => http<Board>(`/api/attendance/today${siteId ? `?siteId=${siteId}` : ''}`),
    refetchInterval: 60_000,
    enabled,
  })

export const usePendingReviews = () =>
  useQuery({
    queryKey: ['reviews'],
    queryFn: () => http<PendingReview[]>('/api/attendance/reviews'),
  })

export const useReview = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: ({ id, approve }: { id: string; approve: boolean }) =>
      http<Shift>(`/api/attendance/reviews/${id}`, { method: 'POST', body: { approve } }),
    meta: { success: 'Revisión guardada' },
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: ['reviews'] }),
        queryClient.invalidateQueries({ queryKey: ['board'] }),
      ]),
  })
}
