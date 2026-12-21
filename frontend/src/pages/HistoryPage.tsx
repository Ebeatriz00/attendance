import { useMyShifts } from '../features/attendance/api'
import { ShiftCard } from '../features/attendance/components/ShiftCard'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

export function HistoryPage() {
  const shifts = useMyShifts()

  return (
    <div className="mx-auto max-w-md">
      <PageHeader title="Mis jornadas" description="Últimos 30 registros." />
      <QueryState query={shifts}>
        {(data) =>
          data.length === 0 ? (
            <p className="text-sm text-slate-500">Aún no tienes marcas.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {data.map((shift) => (
                <ShiftCard key={shift.id} shift={shift} />
              ))}
            </ul>
          )
        }
      </QueryState>
    </div>
  )
}
