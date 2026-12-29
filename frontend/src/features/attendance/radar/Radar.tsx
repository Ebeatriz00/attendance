import { UserRound } from 'lucide-react'
import { useRef, type KeyboardEvent, type PointerEvent } from 'react'
import { cn } from '../../../shared/ui/cn'
import { distanceOf, limitTo, type Offset } from './offset'
import { RadarRings } from './RadarRings'

type RadarProps = {
  radius: number
  offset: Offset
  disabled: boolean
  onMove: (offset: Offset) => void
}

const REACH_FACTOR = 3
const EDGE_FACTOR = 0.86
const STEP_METERS = 10

const arrows: Record<string, Offset> = {
  ArrowUp: { east: 0, north: STEP_METERS },
  ArrowDown: { east: 0, north: -STEP_METERS },
  ArrowRight: { east: STEP_METERS, north: 0 },
  ArrowLeft: { east: -STEP_METERS, north: 0 },
}

export function Radar({ radius, offset, disabled, onMove }: RadarProps) {
  const area = useRef<HTMLDivElement>(null)
  const reach = radius * REACH_FACTOR
  const edge = reach * EDGE_FACTOR
  const shown = limitTo(offset, edge)
  const inside = distanceOf(offset) <= radius
  const percent = (meters: number) => 50 + (meters / reach) * 50

  const follow = (event: PointerEvent) => {
    if (disabled || !area.current?.hasPointerCapture(event.pointerId)) return
    const box = area.current.getBoundingClientRect()
    const metersPerPixel = (2 * reach) / box.width
    onMove(
      limitTo(
        {
          east: (event.clientX - box.left - box.width / 2) * metersPerPixel,
          north: (box.top + box.height / 2 - event.clientY) * metersPerPixel,
        },
        edge,
      ),
    )
  }

  const step = (event: KeyboardEvent) => {
    const arrow = arrows[event.key]
    if (!arrow || disabled) return
    event.preventDefault()
    onMove(limitTo({ east: offset.east + arrow.east, north: offset.north + arrow.north }, edge))
  }

  return (
    <div
      ref={area}
      className={cn(
        'relative aspect-square w-full select-none overflow-hidden rounded-full bg-nav',
        !disabled && 'cursor-grab touch-none active:cursor-grabbing',
      )}
      onPointerDown={(event) => {
        if (disabled) return
        area.current?.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={follow}
    >
      <RadarRings radius={radius} reach={reach} offset={shown} inside={inside} />
      <button
        type="button"
        disabled={disabled}
        aria-label={`Tu ubicación, a ${distanceOf(offset)} metros de la sede. Muévela con las flechas.`}
        onKeyDown={step}
        className={cn(
          'absolute grid size-12 -translate-1/2 place-items-center rounded-full border-4 border-white text-white shadow-xl outline-white',
          inside ? 'bg-brand-500' : 'bg-red-700',
        )}
        style={{ left: `${percent(shown.east)}%`, top: `${percent(-shown.north)}%` }}
      >
        <UserRound className="size-5" aria-hidden />
      </button>
    </div>
  )
}
