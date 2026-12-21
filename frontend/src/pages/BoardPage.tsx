import { useState } from 'react'
import { BoardTable } from '../features/supervision/BoardTable'
import { SummaryTiles } from '../features/supervision/SummaryTiles'
import { useBoard, useSites } from '../features/supervision/api'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'
import { Select } from '../shared/ui/Select'

export function BoardPage() {
  const [siteId, setSiteId] = useState('')
  const sites = useSites()
  const board = useBoard(siteId)

  return (
    <>
      <PageHeader
        title="Asistencia de hoy"
        description="Se actualiza cada minuto."
        actions={
          <Select
            label="Sede"
            value={siteId}
            onChange={(e) => setSiteId(e.target.value)}
            options={[
              { value: '', label: 'Todas' },
              ...(sites.data ?? []).map((s) => ({ value: s.id, label: s.name })),
            ]}
          />
        }
      />
      <QueryState query={board}>
        {(data) => (
          <div className="flex flex-col gap-6">
            <SummaryTiles summary={data.summary} />
            <BoardTable rows={data.rows} />
          </div>
        )}
      </QueryState>
    </>
  )
}
