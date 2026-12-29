import { useState } from 'react'
import { useSites } from '../features/attendance/api'
import { formatLongDate, todayInLima } from '../features/attendance/time'
import { useBoard } from '../features/supervision/api'
import { DayBoard } from '../features/supervision/DayBoard'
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
        description={
          <span className="inline-block first-letter:capitalize">
            {formatLongDate(todayInLima())}
          </span>
        }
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
      <QueryState query={sites}>
        {(siteList) => (
          <QueryState query={board}>
            {(data) => (
              <DayBoard
                board={data}
                sites={siteId ? siteList.filter(({ id }) => id === siteId) : siteList}
              />
            )}
          </QueryState>
        )}
      </QueryState>
    </>
  )
}
