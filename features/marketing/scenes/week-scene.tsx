"use client"

import { motion } from "motion/react"
import { Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const LENGTHS = [600, 4000]

const DAYS = [
  { name: "M", finished: 2 },
  { name: "T", finished: 1 },
  { name: "W", finished: 4 },
  { name: "T", finished: 2 },
  { name: "F", finished: 3 },
]
const BEST = Math.max(...DAYS.map((day) => day.finished))

export function WeekScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <p className="text-ink-soft">Finished this week</p>
      <span className="text-title font-semibold">12 steps</span>
      <div className="mt-3 flex h-24 items-end gap-2 sm:h-28">
        {DAYS.map(({ name, finished }, index) => (
          <div
            key={index}
            className="flex h-full flex-1 flex-col justify-end gap-1 text-center text-ink-soft"
          >
            <motion.div
              className={finished === BEST ? "bg-purple" : "bg-surface-hover"}
              style={{ borderRadius: 8 }}
              initial={false}
              animate={{
                height: beat === 0 ? "8%" : `${(finished / BEST) * 80}%`,
              }}
              transition={{
                type: "spring",
                bounce: 0.15,
                duration: 0.8,
                delay: index * 0.06,
              }}
            />
            {name}
          </div>
        ))}
      </div>
    </Miniature>
  )
}
