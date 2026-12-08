"use client"

import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react"
import { clsx } from "clsx"
import { SectionTitle } from "@/features/marketing/parts"
import { MorningScene } from "@/features/marketing/scenes/chat-scene"
import { FocusScene } from "@/features/marketing/scenes/focus-scene"
import { Stage, type Tone } from "@/features/marketing/scenes/stage"
import { WeekScene } from "@/features/marketing/scenes/week-scene"

const MOMENTS: {
  title: string
  body: string
  tone: Tone
  scene: React.ReactNode
}[] = [
  {
    title: "Morning",
    body: "One message with one small step. Answer with one word.",
    tone: "yellow",
    scene: <MorningScene />,
  },
  {
    title: "Afternoon",
    body: "Press start. The timer holds your place when you drift off.",
    tone: "green",
    scene: <FocusScene />,
  },
  {
    title: "Evening",
    body: "See what you finished. What you didn't is already rescheduled.",
    tone: "purple",
    scene: <WeekScene />,
  },
]

const MOMENT_MS = 8000

/** Plays through the day until someone picks a moment, then stays there. */
export function Day() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const still = useReducedMotion()
  const [current, setCurrent] = useState(0)
  const [picked, setPicked] = useState(false)
  const playing = inView && !still && !picked

  useEffect(() => {
    if (!playing) return
    const timeout = window.setTimeout(
      () => setCurrent((current + 1) % MOMENTS.length),
      MOMENT_MS
    )
    return () => window.clearTimeout(timeout)
  }, [playing, current])

  const moment = MOMENTS[current]
  return (
    <section className="mt-32">
      <SectionTitle title="A day with Fleent.">
        Three light touches, and the rest of the day is yours.
      </SectionTitle>
      <div
        ref={ref}
        className="grid gap-2 rounded-panel bg-surface p-2 md:grid-cols-[1fr_1.5fr]"
      >
        <div className="flex flex-col justify-center gap-1 p-2">
          {MOMENTS.map(({ title, body }, index) => {
            const active = index === current
            return (
              <button
                key={title}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCurrent(index)
                  setPicked(true)
                }}
                className={clsx(
                  "press rounded-control p-4 text-left",
                  active ? "bg-canvas" : "hover:bg-surface-hover"
                )}
              >
                <h3 className="text-lead">{title}</h3>
                <p className="mt-1 text-ink-soft">{body}</p>
              </button>
            )
          })}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={moment.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <Stage tone={moment.tone} className="h-96 md:h-112">
              {moment.scene}
            </Stage>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
