import { UsersRound } from 'lucide-react'
import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { useNow } from '../../shared/motion/useNow'
import { EmptyState } from '../../shared/ui/EmptyState'
import { SegmentedFilter } from '../../shared/ui/SegmentedFilter'
import { TimelineLegend } from '../attendance/timeline/TimelineLegend'
import type { Site } from '../attendance/types'
import type { Board } from './api'
import { filterRows, type BoardFilter } from './filterRows'
import { PersonDrawer } from './PersonDrawer'
import { TeamTimeline } from './TeamTimeline'

const CLOCK_MS = 15_000

export function DayBoard({ board, sites }: { board: Board; sites: Site[] }) {
  const [filter, setFilter] = useState<BoardFilter>('all')
  const [params, setParams] = useSearchParams()
  const now = useNow(CLOCK_MS)
  const { summary } = board
  const rows = filterRows(board.rows, filter)

  const options: Array<{ value: BoardFilter; label: string; count: number }> = [
    { value: 'all', label: 'Todos', count: summary.workers },
    { value: 'late', label: 'Tarde', count: summary.late },
    { value: 'absent', label: 'Sin marca', count: summary.absent },
    { value: 'pending', label: 'Por revisar', count: summary.pendingReview },
  ]

  return (
    <>
      <p className="mb-5 text-4xl leading-tight font-extrabold sm:text-5xl">
        {summary.present} de {summary.workers} ya marcaron
      </p>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
        <div className="-mx-4 max-w-[100vw] overflow-x-auto px-4 sm:mx-0 sm:px-0">
          <SegmentedFilter label="Mostrar" value={filter} options={options} onChange={setFilter} />
        </div>
        <TimelineLegend />
      </div>
      {rows.length === 0 ? (
        <EmptyState icon={UsersRound} title="Nadie en este grupo por ahora" />
      ) : (
        <TeamTimeline
          rows={rows}
          sites={sites}
          now={now}
          onOpen={(person) => setParams({ person })}
        />
      )}
      <PersonDrawer
        row={board.rows.find(({ userId }) => userId === params.get('person'))}
        sites={sites}
        now={now}
        onClose={() => setParams({})}
      />
    </>
  )
}
