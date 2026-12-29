import { useQuery } from '@tanstack/react-query'
import { API_URL } from '../api/http'

export function ServerWakeUp() {
  const { isPending } = useQuery({
    queryKey: ['health'],
    queryFn: () => fetch(`${API_URL}/health`).then((r) => r.ok || Promise.reject()),
    retry: 20,
    retryDelay: 3000,
    staleTime: Infinity,
  })

  if (!isPending) return null

  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-20 z-30 mx-auto w-fit max-w-[calc(100%-2rem)] rounded-control bg-ink px-4 py-2.5 text-sm text-white shadow-lg lg:bottom-4"
    >
      Despertando el servidor de la demo, puede tardar unos segundos…
    </div>
  )
}
