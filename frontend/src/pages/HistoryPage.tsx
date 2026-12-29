import { CalendarDays } from 'lucide-react'
import { useMyShifts, useSites } from '../features/attendance/api'
import { ShiftHistory } from '../features/attendance/timeline/ShiftHistory'
import { useSession } from '../shared/auth/session'
import { useNow } from '../shared/motion/useNow'
import { EmptyState } from '../shared/ui/EmptyState'
import { PageHeader } from '../shared/ui/PageHeader'
import { QueryState } from '../shared/ui/QueryState'

const CLOCK_MS = 60_000

export function HistoryPage() {
  const siteId = useSession()?.user.site?.id
  const sites = useSites()
  const shifts = useMyShifts()
  const now = useNow(CLOCK_MS)
  const site = sites.data?.find(({ id }) => id === siteId)

  return (
    <>
      <PageHeader title="Mis jornadas" description="Tus últimas 30 jornadas." />
      <QueryState query={shifts}>
        {(data) =>
          data.length === 0 || !site ? (
            <EmptyState
              icon={CalendarDays}
              title="Aún no tienes jornadas"
              description="Cuando marques tu entrada, tu día aparecerá aquí."
            />
          ) : (
            <ShiftHistory shifts={data} site={site} now={now} />
          )
        }
      </QueryState>
    </>
  )
}
