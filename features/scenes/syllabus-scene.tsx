"use client"

import { motion } from "motion/react"
import { Pdf01Icon } from "@hugeicons/core-free-icons"
import { Appear, Miniature } from "@/features/scenes/stage"
import { useBeats } from "@/features/scenes/use-beats"
import { Icon } from "@/ui/icon"

const LENGTHS = [700, 1300, 600, 600, 3200]

const DEADLINES = [
  ["Lab report", "14 Oct"],
  ["Midterm", "2 Nov"],
  ["Final paper", "11 Dec"],
]

export function SyllabusScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <div className="rounded-control bg-surface p-3">
        <div className="flex items-center gap-2 font-medium">
          <Icon of={Pdf01Icon} className="size-5 text-orange" />
          Biology syllabus
        </div>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-surface-hover">
          <motion.div
            className="h-full origin-left rounded-full bg-orange"
            initial={false}
            animate={{ scaleX: beat === 0 ? 0 : 1 }}
            transition={{ duration: beat === 1 ? 1.1 : 0.2 }}
          />
        </div>
      </div>
      <ul className="mt-4 flex flex-col gap-3 px-1">
        {DEADLINES.map(([title, due], index) => (
          <li key={title}>
            <Appear when={beat > index + 1} className="flex justify-between">
              <span className="font-medium">{title}</span>
              <span className="text-ink-soft">{due}</span>
            </Appear>
          </li>
        ))}
      </ul>
    </Miniature>
  )
}
