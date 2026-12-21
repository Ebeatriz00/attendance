import { http } from '../../shared/api/http'
import type { Session } from '../../shared/auth/types'

export type LoginInput = { email: string; password: string }

export const authApi = {
  login: (input: LoginInput) => http<Session>('/api/auth/login', { method: 'POST', body: input }),
}
