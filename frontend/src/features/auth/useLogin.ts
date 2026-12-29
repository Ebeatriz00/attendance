import { useMutation, useQueryClient } from '@tanstack/react-query'
import { sessionStore } from '../../shared/auth/session'
import { authApi } from './api'

export const useLogin = () => {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: authApi.login,
    onSuccess: (session) => {
      queryClient.removeQueries()
      sessionStore.set(session)
    },
  })
}
