import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import { DemoBanner } from '../shared/ui/DemoBanner'
import { ServerWakeUp } from '../shared/ui/ServerWakeUp'
import { queryClient } from './queryClient'
import { router } from './router'

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DemoBanner />
      <RouterProvider router={router} />
      <ServerWakeUp />
    </QueryClientProvider>
  )
}
