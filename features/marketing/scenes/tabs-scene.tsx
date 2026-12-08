"use client"

import { motion } from "motion/react"
import { clsx } from "clsx"
import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const TABS = [
  "Rubric",
  "Email",
  "Lecture 4",
  "Recipes",
  "Group chat",
  "Wikipedia",
  "Shoes",
  "Lecture 4 again",
]
const THE_ONE = "Rubric"
const LENGTHS = [500, ...TABS.map(() => 280), 900, 3200]
const CLOSED = LENGTHS.length - 1

/** Tabs pile up, then all but the one that matters close. */
export function TabsScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <div className="flex flex-wrap gap-2">
        {TABS.map((tab, index) => {
          const kept = beat === CLOSED && tab === THE_ONE
          const open = beat > index && (beat < CLOSED || kept)
          return (
            <motion.span
              key={tab}
              initial={false}
              animate={{ scale: open ? 1 : 0 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
              className={clsx(
                "rounded-control px-3 py-2 font-medium transition-colors",
                kept ? "bg-purple text-canvas" : "bg-surface-hover"
              )}
            >
              {tab}
            </motion.span>
          )
        })}
      </div>
      <Appear when={beat === CLOSED} className="mt-4 text-ink-soft">
        Just this one for now.
      </Appear>
    </Miniature>
  )
}
