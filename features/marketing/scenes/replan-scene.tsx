"use client"

import { motion } from "motion/react"
import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const LENGTHS = [1600, 1200, 3200]

const DAYS = ["M", "T", "W", "T", "F"]

export function ReplanScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <div className="grid grid-cols-5 gap-2 text-center font-medium">
        {DAYS.map((day, index) => (
          <span key={index}>{day}</span>
        ))}
        <Block column={1} row={2} />
        <Block column={3} row={2} />
        <Block column={5} row={2} />
        <Block column={5} row={3} />
        <motion.div
          layout
          transition={{ type: "spring", bounce: 0.2, duration: 0.8 }}
          className="h-12 bg-yellow"
          style={{
            gridColumnStart: beat === 0 ? 2 : 4,
            gridRowStart: 2,
            borderRadius: 8,
          }}
        />
      </div>
      <Appear when={beat === 2} className="mt-4 text-center font-medium">
        Moved to Thursday. You&apos;re fine.
      </Appear>
    </Miniature>
  )
}

function Block({ column, row }: { column: number; row: number }) {
  return (
    <div
      className="h-12 rounded-control bg-surface-hover"
      style={{ gridColumnStart: column, gridRowStart: row }}
    />
  )
}
