import { MutationCache, QueryClient } from '@tanstack/react-query'
import { ApiError } from '../shared/api/http'
import { notify } from '../shared/feedback/toasts'

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: { success?: string }
  }
}

export const queryClient = new QueryClient({
  mutationCache: new MutationCache({
    onSuccess: (_data, _variables, _result, mutation) => {
      if (mutation.meta?.success) notify.success(mutation.meta.success)
    },
  }),
  defaultOptions: {
    queries: {
      retry: (failureCount, error) =>
        !(error instanceof ApiError && error.status < 500) && failureCount < 2,
    },
  },
})
