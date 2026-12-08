"use client"

import { useEffect, useRef, useState } from "react"
import { useInView, useReducedMotion } from "motion/react"

/**
 * Plays a scene as numbered beats, each held for its length in milliseconds.
 * Only plays on screen. With reduced motion it rests on the last beat, so the
 * last beat of every scene must show the finished picture.
 */
export function useBeats(lengths: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const still = useReducedMotion()
  const [beat, setBeat] = useState(0)
  const last = lengths.length - 1

  useEffect(() => {
    if (still ? beat === last : !inView) return
    const timeout = window.setTimeout(
      () => setBeat(still ? last : (beat + 1) % lengths.length),
      still ? 0 : lengths[beat]
    )
    return () => window.clearTimeout(timeout)
  }, [beat, inView, last, lengths, still])

  return { ref, beat }
}
