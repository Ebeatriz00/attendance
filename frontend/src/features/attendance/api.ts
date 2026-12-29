import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { http } from '../../shared/api/http'
import type { MarkResult, Position, Shift, Site } from './types'

export const useSites = () =>
  useQuery({ queryKey: ['sites'], queryFn: () => http<Site[]>('/api/sites'), staleTime: Infinity })

export const useMyShifts = () =>
  useQuery({ queryKey: ['my-shifts'], queryFn: () => http<Shift[]>('/api/attendance/me') })

export const useMark = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: (position: Position) =>
      http<MarkResult>('/api/attendance/mark', { method: 'POST', body: position }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['my-shifts'] }),
  })
}
