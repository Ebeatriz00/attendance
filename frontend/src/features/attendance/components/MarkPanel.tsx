import { LocateFixed, LogIn, LogOut, CircleCheck } from 'lucide-react'
import { useState } from 'react'
import { notify } from '../../../shared/feedback/toasts'
import { Alert } from '../../../shared/ui/Alert'
import { Button } from '../../../shared/ui/Button'
import { useMark } from '../api'
import { currentPosition } from '../geolocation'
import { Radar } from '../radar/Radar'
import { distanceOf, MAX_ACCURACY_METERS, offsetOf, positionAt, type Offset } from '../radar/offset'
import { formatLongDate, formatTime, todayInLima } from '../time'
import type { MarkResult, Position, Shift, Site } from '../types'
import { LiveClock } from './LiveClock'

const actionOf = (today: Shift | undefined) =>
  !today
    ? { label: 'Marcar entrada', icon: LogIn }
    : !today.checkOutAt
      ? { label: 'Marcar salida', icon: LogOut }
      : { label: 'Jornada completa', icon: CircleCheck }

const announce = ({ action, shift }: MarkResult) =>
  notify.success(
    action === 'check_in'
      ? `Entrada registrada a las ${formatTime(shift.checkInAt)}`
      : `Salida registrada a las ${formatTime(shift.checkOutAt)}`,
  )

export function MarkPanel({ site, today }: { site: Site; today: Shift | undefined }) {
  const mark = useMark()
  const [position, setPosition] = useState<Position>(() =>
    positionAt(site, { east: 45, north: 30 }),
  )
  const [real, setReal] = useState(false)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState<string>()

  const offset = offsetOf(site, position)
  const distance = distanceOf(offset)
  const inside = distance <= site.radiusMeters
  const done = !!today?.checkOutAt
  const busy = locating || mark.isPending
  const { label, icon: Icon } = actionOf(today)

  const move = (next: Offset) => {
    setReal(false)
    setError(undefined)
    setPosition(positionAt(site, next))
  }

  const locate = async () => {
    setError(undefined)
    setLocating(true)
    try {
      const found = await currentPosition()
      if (found.accuracyMeters > MAX_ACCURACY_METERS)
        throw new Error(
          `Tu GPS tiene ${Math.round(found.accuracyMeters)} m de error. Sal a un lugar abierto e inténtalo de nuevo.`,
        )
      setReal(true)
      setPosition(found)
      return found
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLocating(false)
    }
  }

  const submit = async () => {
    const current = real ? await locate() : position
    if (current) mark.mutate(current, { onSuccess: announce })
  }

  return (
    <section className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="flex flex-col gap-7">
        <div>
          <h1 className="text-2xl font-bold">{site.name}</h1>
          <p className="text-muted first-letter:capitalize">
            {formatLongDate(todayInLima())}, {site.address}
          </p>
        </div>
        <LiveClock site={site} today={today} />
        <div>
          <button
            type="button"
            onClick={submit}
            disabled={done || busy}
            className="flex min-h-24 w-full items-center justify-center gap-4 rounded-panel bg-sign px-6 text-2xl font-extrabold text-ink shadow-[0_6px_0_var(--color-sign-dark)] transition enabled:hover:brightness-105 enabled:active:translate-y-1 enabled:active:shadow-[0_2px_0_var(--color-sign-dark)] disabled:bg-line disabled:text-muted disabled:shadow-none sm:text-3xl"
          >
            <Icon className="size-8" strokeWidth={2.5} aria-hidden />
            {busy ? 'Un momento…' : label}
          </button>
          {!done && (
            <p className="mt-5 text-lg">
              {inside ? (
                <>
                  Estás en la zona, a <strong>{distance} m</strong> de la sede.
                </>
              ) : (
                <>
                  Estás fuera de la zona, a <strong>{distance.toLocaleString('es-PE')} m</strong>.
                  Puedes marcar, pero tu supervisor tendrá que revisarlo.
                </>
              )}
            </p>
          )}
        </div>
        {(error || mark.error) && <Alert>{error ?? mark.error?.message}</Alert>}
      </div>
      <div className="mx-auto w-full max-w-lg">
        <Radar radius={site.radiusMeters} offset={offset} disabled={done || busy} onMove={move} />
        {!done && (
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <p className="flex-1 basis-52">
              {real
                ? 'Usando tu ubicación real. Arrastra el punto para volver a simular.'
                : 'Es una demo: arrastra el punto para simular dónde estás.'}
            </p>
            <Button variant="secondary" loading={locating} onClick={locate}>
              <LocateFixed className="size-4" aria-hidden />
              Usar mi ubicación
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
