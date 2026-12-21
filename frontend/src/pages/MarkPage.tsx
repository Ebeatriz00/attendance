import { useMyShifts } from '../features/attendance/api'
import { MarkPanel } from '../features/attendance/components/MarkPanel'
import { ShiftCard } from '../features/attendance/components/ShiftCard'
import { todayInLima } from '../features/attendance/time'
import { QueryState } from '../shared/ui/QueryState'

const RECENT = 5

export function MarkPage() {
  const shifts = useMyShifts()

  return (
    <div className="mx-auto flex max-w-md flex-col gap-6">
      <QueryState query={shifts}>
        {(data) => (
          <>
            <MarkPanel today={data.find((s) => s.workDate === todayInLima())} />
            <section>
              <h2 className="mb-3 font-semibold">Últimas jornadas</h2>
              <ul className="flex flex-col gap-3">
                {data.slice(0, RECENT).map((shift) => (
                  <ShiftCard key={shift.id} shift={shift} />
                ))}
              </ul>
            </section>
          </>
        )}
      </QueryState>
    </div>
  )
}
