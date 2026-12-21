import { useMutation } from '@tanstack/react-query'
import { authApi } from './api'
import { sessionStore } from '../../shared/auth/session'

export const useLogin = () =>
  useMutation({
    mutationFn: authApi.login,
    onSuccess: sessionStore.set,
  })
