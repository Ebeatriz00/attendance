import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { Toaster } from '../shared/feedback/Toaster'
import { ServerWakeUp } from '../shared/ui/ServerWakeUp'
import { queryClient } from './queryClient'
import { router } from './router'

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ServerWakeUp />
      <Toaster />
    </QueryClientProvider>
  )
}
