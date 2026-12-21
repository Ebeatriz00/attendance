import { useState } from 'react'
import { useSession } from '../../../shared/auth/session'
import { Alert } from '../../../shared/ui/Alert'
import { Card } from '../../../shared/ui/Card'
import { cn } from '../../../shared/ui/cn'
import { useMark } from '../api'
import { currentPosition } from '../geolocation'
import { formatTime, todayInLima } from '../time'
import type { Shift } from '../types'

const actionLabel = (today: Shift | undefined) =>
  !today ? 'Marcar entrada' : !today.checkOutAt ? 'Marcar salida' : 'Jornada completa'

export function MarkPanel({ today }: { today: Shift | undefined }) {
  const site = useSession()?.user.site
  const mark = useMark()
  const [simulate, setSimulate] = useState(true)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string>()
  const done = !!today?.checkOutAt

  const submit = async () => {
    setError(undefined)
    setLocating(true)
    try {
      const position =
        simulate && site
          ? { latitude: site.latitude, longitude: site.longitude, accuracyMeters: 10 }
          : await currentPosition()
      mark.mutate(position)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLocating(false)
    }
  }

  return (
    <Card className="flex flex-col items-center gap-4 text-center">
      <div>
        <p className="text-sm text-slate-500">{site?.name ?? 'Sin sede asignada'}</p>
        <p className="text-xs text-slate-400">{todayInLima()}</p>
      </div>
      <button
        onClick={submit}
        disabled={done || locating || mark.isPending}
        className={cn(
          'size-44 rounded-full text-lg font-semibold text-white shadow-lg transition focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-brand-500',
          done
            ? 'bg-slate-300'
            : today
              ? 'bg-slate-900 hover:bg-slate-700'
              : 'bg-brand-500 hover:bg-brand-600',
        )}
      >
        {locating || mark.isPending ? 'Ubicando…' : actionLabel(today)}
      </button>
      {today && (
        <p className="text-sm text-slate-600">
          Entrada {formatTime(today.checkInAt)} · Salida {formatTime(today.checkOutAt)}
        </p>
      )}
      <label className="flex items-center gap-2 text-xs text-slate-500">
        <input
          type="checkbox"
          className="accent-brand-500"
          checked={simulate}
          onChange={(e) => setSimulate(e.target.checked)}
        />
        Simular que estoy en la sede (solo demo)
      </label>
      {(error || mark.error) && <Alert>{error ?? mark.error?.message}</Alert>}
      {mark.data?.shift.reviewStatus === 'pending' && (
        <p className="text-sm text-amber-700">
          Marcaste a{' '}
          {mark.data.shift.checkOutDistanceMeters ?? mark.data.shift.checkInDistanceMeters} m de la
          sede. Tu supervisor revisará la marca.
        </p>
      )}
    </Card>
  )
}
