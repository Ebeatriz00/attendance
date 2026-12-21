import { Badge } from '../../shared/ui/Badge'
import { Table } from '../../shared/ui/Table'
import { reviewLabels } from '../attendance/labels'
import { formatTime } from '../attendance/time'
import type { BoardRow } from './api'

const statusLabels = { absent: 'Ausente', working: 'En jornada', done: 'Jornada completa' }
const statusTones = { absent: 'neutral', working: 'info', done: 'success' } as const

export function BoardTable({ rows }: { rows: BoardRow[] }) {
  return (
    <Table
      rows={rows}
      rowKey={(r) => r.userId}
      columns={[
        { header: 'Colaborador', cell: (r) => r.fullName },
        { header: 'Sede', cell: (r) => r.siteName ?? '—' },
        {
          header: 'Estado',
          cell: (r) => <Badge tone={statusTones[r.status]}>{statusLabels[r.status]}</Badge>,
        },
        { header: 'Entrada', cell: (r) => formatTime(r.shift?.checkInAt ?? null) },
        { header: 'Salida', cell: (r) => formatTime(r.shift?.checkOutAt ?? null) },
        {
          header: 'Tardanza',
          align: 'right',
          cell: (r) => (r.shift?.lateMinutes ? `${r.shift.lateMinutes} min` : '—'),
        },
        { header: 'Ubicación', cell: (r) => (r.shift ? reviewLabels[r.shift.reviewStatus] : '—') },
      ]}
    />
  )
}
