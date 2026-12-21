import { Badge } from '../../../shared/ui/Badge'
import { reviewLabels, reviewTones } from '../labels'
import { formatDuration, formatTime, formatWorkDate } from '../time'
import type { Shift } from '../types'

export function ShiftCard({ shift }: { shift: Shift }) {
  return (
    <li className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <div className="flex items-center justify-between gap-2">
        <p className="font-medium capitalize">{formatWorkDate(shift.workDate)}</p>
        <Badge tone={reviewTones[shift.reviewStatus]}>{reviewLabels[shift.reviewStatus]}</Badge>
      </div>
      <dl className="mt-2 grid grid-cols-3 gap-2 text-sm">
        <div>
          <dt className="text-xs text-slate-500">Entrada</dt>
          <dd>{formatTime(shift.checkInAt)}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Salida</dt>
          <dd>{formatTime(shift.checkOutAt)}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Trabajado</dt>
          <dd>{formatDuration(shift.workedMinutes)}</dd>
        </div>
      </dl>
      {shift.lateMinutes > 0 && (
        <p className="mt-2 text-xs text-amber-700">Tardanza: {shift.lateMinutes} min</p>
      )}
    </li>
  )
}
