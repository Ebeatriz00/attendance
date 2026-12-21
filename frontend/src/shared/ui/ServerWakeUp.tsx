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
      className="fixed inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-slate-900 px-4 py-2 text-xs text-white shadow-lg"
    >
      Despertando el servidor de la demo, puede tardar unos segundos…
    </div>
  )
}
