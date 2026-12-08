"use client"

import { useEffect } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"
import { CheckMark } from "@/ui/check"

const LENGTHS = [800, 3600, 2400]
const SESSION_SECONDS = 25 * 60

export function FocusScene() {
  const { ref, beat } = useBeats(LENGTHS)
  const progress = useMotionValue(0)
  const clock = useTransform(progress, (value) => {
    const left = Math.round(SESSION_SECONDS * (1 - value))
    const seconds = String(left % 60).padStart(2, "0")
    return `${Math.floor(left / 60)}:${seconds}`
  })

  useEffect(() => {
    const playback = animate(progress, beat === 0 ? 0 : 1, {
      duration: beat === 1 ? 3.4 : 0.3,
      ease: "easeInOut",
    })
    return () => playback.stop()
  }, [beat, progress])

  return (
    <Miniature ref={ref} className="flex flex-col items-center gap-4">
      <div className="relative flex size-28 items-center justify-center sm:size-36">
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 -rotate-90 fill-none"
        >
          <circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="7"
            className="stroke-surface-hover"
          />
          <motion.circle
            cx="50"
            cy="50"
            r="45"
            strokeWidth="7"
            strokeLinecap="round"
            className="stroke-ink"
            style={{ pathLength: progress }}
          />
        </svg>
        <motion.span className="text-title font-semibold tabular-nums">
          {clock}
        </motion.span>
      </div>
      <span className="flex items-center gap-2 font-medium">
        <CheckMark checked={beat === 2} />
        One messy sentence
      </span>
    </Miniature>
  )
}
