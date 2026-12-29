import type { BoardRow } from './api'

export const dayStatusLabels: Record<BoardRow['status'], string> = {
  absent: 'Sin marca',
  working: 'En jornada',
  done: 'Jornada completa',
}
