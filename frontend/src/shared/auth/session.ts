import { useSyncExternalStore } from 'react'
import type { Session } from './types'

const STORAGE_KEY = 'session'
const listeners = new Set<() => void>()

function read(): Session | null {
  const raw = localStorage.getItem(STORAGE_KEY)
  const session: Session | null = raw ? JSON.parse(raw) : null
  return session && new Date(session.expiresAt) > new Date() ? session : null
}

let current = read()

function update(session: Session | null) {
  current = session
  if (session) localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  else localStorage.removeItem(STORAGE_KEY)
  listeners.forEach((listener) => listener())
}

export const sessionStore = {
  get: () => current,
  set: (session: Session) => update(session),
  clear: () => update(null),
  subscribe: (listener: () => void) => {
    listeners.add(listener)
    return () => listeners.delete(listener)
  },
}

export const useSession = () => useSyncExternalStore(sessionStore.subscribe, sessionStore.get)
