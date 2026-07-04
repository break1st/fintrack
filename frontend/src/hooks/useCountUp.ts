import { useEffect, useRef, useState } from "react"

/**
 * Anima um numero de 0 (ou do valor anterior) ate `target`, produzindo o efeito
 * de contador dos StatCards do Dashboard. Usa requestAnimationFrame + easing.
 */
export function useCountUp(target: number, duration = 900): number {
  const [value, setValue] = useState(0)
  const fromRef = useRef(0)

  useEffect(() => {
    const from = fromRef.current
    const diff = target - from
    let raf = 0
    let start: number | null = null

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / duration, 1)
      setValue(from + diff * easeOutCubic(progress))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        fromRef.current = target
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target, duration])

  return value
}
