import { useEffect, useRef, useState } from 'react'

const DURATION_MS = 450

const prefersReducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const easeOut = (progress: number) => 1 - (1 - progress) ** 3

export function useAnimatedNumber(target: number) {
  const [shown, setShown] = useState(target)
  const current = useRef(target)

  useEffect(() => {
    const from = current.current
    if (from === target) return
    const startedAt = performance.now()
    const duration = prefersReducedMotion() ? 0 : DURATION_MS
    let frame = requestAnimationFrame(function step(now) {
      const progress = duration === 0 ? 1 : Math.min(1, Math.max(0, now - startedAt) / duration)
      current.current = progress === 1 ? target : from + (target - from) * easeOut(progress)
      setShown(current.current)
      if (progress < 1) frame = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(frame)
  }, [target])

  return shown
}
