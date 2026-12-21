import { sessionStore } from '../auth/session'

export const API_URL = import.meta.env.VITE_API_URL ?? ''

export type ProblemDetails = {
  title?: string
  detail?: string
  status?: number
  errors?: Record<string, string[]>
}

export class ApiError extends Error {
  readonly status: number
  readonly problem: ProblemDetails

  constructor(status: number, problem: ProblemDetails) {
    super(problem.detail ?? problem.title ?? 'Ocurrió un error inesperado')
    this.status = status
    this.problem = problem
  }
}

type RequestOptions = {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
  body?: unknown
}

async function send(path: string, { method = 'GET', body }: RequestOptions = {}) {
  const token = sessionStore.get()?.accessToken
  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 401 && token) sessionStore.clear()
  if (!response.ok) throw new ApiError(response.status, await response.json().catch(() => ({})))
  return response
}

export async function http<T>(path: string, options?: RequestOptions): Promise<T> {
  const response = await send(path, options)
  return response.status === 204 ? (undefined as T) : response.json()
}

export async function downloadFile(path: string) {
  const response = await send(path)
  const fileName =
    /filename="?([^";]+)"?/.exec(response.headers.get('Content-Disposition') ?? '')?.[1] ??
    'archivo'
  const url = URL.createObjectURL(await response.blob())
  Object.assign(document.createElement('a'), { href: url, download: fileName }).click()
  URL.revokeObjectURL(url)
}
