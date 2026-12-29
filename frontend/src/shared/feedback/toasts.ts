import { useSyncExternalStore } from 'react'

export type Toast = { id: number; tone: 'success' | 'error'; message: string }

const DURATION_MS = 5000
const listeners = new Set<() => void>()
let toasts: Toast[] = []
let nextId = 1

function update(next: Toast[]) {
  toasts = next
  listeners.forEach((listener) => listener())
}

const dismiss = (id: number) => update(toasts.filter((toast) => toast.id !== id))

function show(tone: Toast['tone'], message: string) {
  const id = nextId++
  update([{ id, tone, message }])
  setTimeout(() => dismiss(id), DURATION_MS)
}

const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export const notify = {
  success: (message: string) => show('success', message),
  error: (message: string) => show('error', message),
  dismiss,
}

export const useToasts = () => useSyncExternalStore(subscribe, () => toasts)
