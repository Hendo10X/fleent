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
import { easeSnap } from "@/ui/motion-root"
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

const MOMENT_MS = 6500
const SWIPE_PX = 40

const SLIDE = {
  enter: (direction: number) => ({ x: `${direction * 100}%` }),
  rest: { x: "0%" },
  leave: (direction: number) => ({ x: `${direction * -100}%` }),
}

/** Plays through the day on a loop. Picking or swiping restarts the clock. */
export function Day() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.3 })
  const still = useReducedMotion()
  const [{ current, direction }, setPlace] = useState({
    current: 0,
    direction: 1,
  })
  const playing = inView && !still

  function go(to: number, direction: number) {
    const count = MOMENTS.length
    setPlace({ current: (to + count) % count, direction })
  }

  useEffect(() => {
    if (!playing) return
    const timeout = window.setTimeout(() => go(current + 1, 1), MOMENT_MS)
    return () => window.clearTimeout(timeout)
  }, [playing, current])

  const moment = MOMENTS[current]
  return (
    <section className="mt-20 sm:mt-32">
      <SectionTitle title="A day with Fleent.">
        Three light touches, and the rest of the day is yours.
      </SectionTitle>
      <div
        ref={ref}
        className="grid gap-2 rounded-panel bg-surface p-2 md:grid-cols-[1fr_1.5fr]"
      >
        <div className="flex gap-1 md:flex-col md:justify-center md:p-2">
          {MOMENTS.map(({ title, body }, index) => {
            const active = index === current
            return (
              <button
                key={title}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  if (!active) go(index, index > current ? 1 : -1)
                }}
                className={clsx(
                  "relative min-h-12 flex-1 press overflow-hidden rounded-card text-center md:flex-none md:p-4 md:text-left",
                  active ? "bg-canvas" : "hover:bg-surface-hover"
                )}
              >
                <h3 className="text-body md:text-lead">{title}</h3>
                <p className="mt-1 text-ink-soft max-md:hidden">{body}</p>
                {active && playing && (
                  <motion.span
                    aria-hidden
                    className="absolute inset-x-4 bottom-1.5 h-0.5 origin-left rounded-full bg-orange"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: MOMENT_MS / 1000, ease: "linear" }}
                  />
                )}
              </button>
            )
          })}
        </div>
        <motion.div
          className="relative h-72 touch-pan-y overflow-hidden rounded-card md:h-112"
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) < SWIPE_PX) return
            const direction = offset.x < 0 ? 1 : -1
            go(current + direction, direction)
          }}
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={moment.title}
              custom={direction}
              variants={SLIDE}
              initial="enter"
              animate="rest"
              exit="leave"
              transition={{ duration: 0.45, ease: easeSnap }}
              className="absolute inset-0"
            >
              <Stage tone={moment.tone} className="h-full">
                {moment.scene}
              </Stage>
            </motion.div>
          </AnimatePresence>
        </motion.div>
        <div className="grid px-3 pt-2 pb-3 text-center md:hidden">
          {MOMENTS.map(({ title, body }, index) => (
            <p
              key={title}
              className={clsx(
                "col-start-1 row-start-1 text-ink-soft",
                index !== current && "invisible"
              )}
            >
              {body}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
