import { Card } from '../../shared/ui/Card'
import type { Board } from './api'

export function SummaryTiles({ summary }: { summary: Board['summary'] }) {
  const tiles = [
    { label: 'Presentes', value: `${summary.present} / ${summary.workers}` },
    { label: 'Ausentes', value: summary.absent },
    { label: 'Con tardanza', value: summary.late },
    { label: 'Por revisar', value: summary.pendingReview },
  ]

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {tiles.map((tile) => (
        <Card key={tile.label}>
          <p className="text-sm text-slate-500">{tile.label}</p>
          <p className="mt-1 text-3xl font-semibold tabular-nums">{tile.value}</p>
        </Card>
      ))}
    </div>
  )
}
