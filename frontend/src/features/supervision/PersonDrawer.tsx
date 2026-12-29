import { Badge } from '../../shared/ui/Badge'
import { Modal } from '../../shared/ui/Modal'
import { reviewLabels, reviewTones } from '../attendance/labels'
import { formatDuration, formatLateness, minutesBetween } from '../attendance/time'
import type { Site } from '../attendance/types'
import type { BoardRow } from './api'
import { DistanceRuler } from './DistanceRuler'
import { dayStatusLabels } from './labels'
import { ReviewActions } from './ReviewActions'

type PersonDrawerProps = {
  row: BoardRow | undefined
  sites: Site[]
  now: Date
  onClose: () => void
}

export function PersonDrawer({ row, sites, now, onClose }: PersonDrawerProps) {
  const site = sites.find(({ name }) => name === row?.siteName)
  const shift = row?.shift

  return (
    <Modal open={row !== undefined} placement="side" title={row?.fullName ?? ''} onClose={onClose}>
      {row && (
        <div className="flex flex-col gap-6">
          <div>
            <p className="text-3xl font-extrabold">{dayStatusLabels[row.status]}</p>
            <p className="mt-1 text-muted">{row.siteName ?? 'Sin sede asignada'}</p>
          </div>
          {shift ? (
            <>
              <div className="flex flex-wrap items-center gap-2">
                <span className="mr-2 text-lg font-semibold tabular-nums">
                  {formatDuration(shift.workedMinutes ?? minutesBetween(shift.checkInAt, now))}
                </span>
                {shift.lateMinutes > 0 && (
                  <Badge tone="warning">{formatLateness(shift.lateMinutes)} tarde</Badge>
                )}
                <Badge tone={reviewTones[shift.reviewStatus]}>
                  {reviewLabels[shift.reviewStatus]}
                </Badge>
              </div>
              {site && <DistanceRuler shift={shift} radius={site.radiusMeters} />}
              {shift.reviewStatus === 'pending' && <ReviewActions shiftId={shift.id} />}
            </>
          ) : (
            <p>
              Todavía no marca su entrada
              {site && `, prevista a las ${site.shiftStart.slice(0, 5)}`}.
            </p>
          )}
        </div>
      )}
    </Modal>
  )
}
