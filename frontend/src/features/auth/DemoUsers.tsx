import { ChevronRight, LoaderCircle } from 'lucide-react'
import { roles } from '../../brand/brand'
import { Alert } from '../../shared/ui/Alert'
import { useLogin } from './useLogin'

const DEMO_PASSWORD = 'Demo123!'

export function DemoUsers({ onSuccess }: { onSuccess: () => void }) {
  const login = useLogin()

  return (
    <div className="flex flex-col gap-3">
      <ul className="divide-y divide-line overflow-hidden rounded-panel border border-line bg-surface">
        {Object.values(roles).map(({ email, label, summary }) => (
          <li key={email}>
            <button
              className="group flex w-full items-center gap-4 px-4 py-3.5 text-left -outline-offset-2 hover:bg-accent-50 disabled:opacity-60"
              disabled={login.isPending}
              onClick={() => login.mutate({ email, password: DEMO_PASSWORD }, { onSuccess })}
            >
              <span className="flex-1">
                <span className="block font-semibold">{label}</span>
                <span className="block text-sm text-muted">{summary}</span>
              </span>
              {login.isPending && login.variables.email === email ? (
                <LoaderCircle className="size-5 animate-spin text-accent-600" aria-hidden />
              ) : (
                <ChevronRight
                  className="size-5 text-muted transition group-hover:translate-x-0.5 group-hover:text-accent-600"
                  aria-hidden
                />
              )}
            </button>
          </li>
        ))}
      </ul>
      {login.error && <Alert>{login.error.message}</Alert>}
    </div>
  )
}
