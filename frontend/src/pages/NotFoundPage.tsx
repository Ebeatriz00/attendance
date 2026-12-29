import { Compass } from 'lucide-react'
import { Link } from 'react-router'
import { EmptyState } from '../shared/ui/EmptyState'

export function NotFoundPage() {
  return (
    <main className="grid min-h-dvh place-items-center p-4">
      <EmptyState
        icon={Compass}
        title="Esta página no existe"
        description="El enlace puede estar incompleto o la página cambió de lugar."
        action={
          <Link to="/" className="font-medium text-accent-600 underline underline-offset-4">
            Volver al inicio
          </Link>
        }
      />
    </main>
  )
}
