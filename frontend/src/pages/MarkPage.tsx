import { useMyShifts, useSites } from '../features/attendance/api'
import { MarkPanel } from '../features/attendance/components/MarkPanel'
import { todayInLima } from '../features/attendance/time'
import { useSession } from '../shared/auth/session'
import { Alert } from '../shared/ui/Alert'
import { QueryState } from '../shared/ui/QueryState'

export function MarkPage() {
  const siteId = useSession()?.user.site?.id
  const sites = useSites()
  const shifts = useMyShifts()

  return (
    <QueryState query={sites}>
      {(siteList) => {
        const site = siteList.find(({ id }) => id === siteId)
        if (!site) return <Alert>No tienes una sede asignada. Pídela a tu supervisor.</Alert>
        return (
          <QueryState query={shifts}>
            {(data) => (
              <MarkPanel
                site={site}
                today={data.find(({ workDate }) => workDate === todayInLima())}
              />
            )}
          </QueryState>
        )
      }}
    </QueryState>
  )
}
