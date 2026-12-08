"use client"

import { motion } from "motion/react"
import {
  CalendarCheck,
  ListChecks,
  NotePencil,
  Timer,
} from "@phosphor-icons/react"
import { clsx } from "clsx"
import { Cursor } from "@/features/marketing/scenes/cursor"
import { Appear } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"
import { CheckMark } from "@/ui/check"
import { Logo } from "@/ui/logo"

type Beat = {
  length: number
  you: string
  fleent: string
  press?: boolean
  steps: number
  done: number
}

/** You ask for a way in, Fleent lays it out, you start. */
const BEATS: Beat[] = [
  { length: 1200, you: "title", fleent: "rest", steps: 0, done: 0 },
  { length: 1100, you: "split", fleent: "rest", steps: 0, done: 0 },
  { length: 250, you: "split", fleent: "rest", press: true, steps: 0, done: 0 },
  { length: 1000, you: "split", fleent: "step-0", steps: 0, done: 0 },
  { length: 700, you: "split", fleent: "step-1", steps: 1, done: 0 },
  { length: 700, you: "split", fleent: "step-2", steps: 2, done: 0 },
  { length: 900, you: "split", fleent: "rest", steps: 3, done: 0 },
  { length: 1000, you: "check-0", fleent: "rest", steps: 3, done: 0 },
  {
    length: 250,
    you: "check-0",
    fleent: "rest",
    press: true,
    steps: 3,
    done: 1,
  },
  { length: 900, you: "check-0", fleent: "rest", steps: 3, done: 1 },
  { length: 1000, you: "check-1", fleent: "rest", steps: 3, done: 1 },
  {
    length: 250,
    you: "check-1",
    fleent: "rest",
    press: true,
    steps: 3,
    done: 2,
  },
  { length: 2400, you: "title", fleent: "rest", steps: 3, done: 2 },
]
const LENGTHS = BEATS.map((beat) => beat.length)

const STEPS = [
  "Open the rubric",
  "Pick one cause of the revolutions",
  "Write one messy sentence",
]

const NAV = [
  { label: "Today", icon: ListChecks },
  { label: "Focus", icon: Timer },
  { label: "Notes", icon: NotePencil },
  { label: "This week", icon: CalendarCheck },
]

export function DashboardScene() {
  const { ref, beat: index } = useBeats(LENGTHS)
  const beat = BEATS[index]

  return (
    <div
      aria-hidden
      inert
      className="w-full overflow-hidden rounded-panel bg-linear-to-b from-orange to-orange bg-no-repeat p-5 text-left text-small select-none sm:bg-size-[100%_calc(100%-2px)] sm:px-12 sm:pt-16 sm:pb-0 sm:text-body"
    >
      <div ref={ref} className="relative mx-auto max-w-3xl">
        <div className="flex overflow-hidden rounded-card bg-canvas sm:h-120 sm:rounded-b-none">
          <div className="hidden w-44 shrink-0 flex-col gap-1 bg-surface p-3 sm:flex">
            <div className="px-3 pt-1 pb-4">
              <Logo />
            </div>
            {NAV.map(({ label, icon: Icon }, position) => (
              <div
                key={label}
                className={clsx(
                  "flex h-9 items-center gap-2.5 rounded-control px-3 text-small font-medium",
                  position === 0 ? "bg-canvas" : "text-ink-soft"
                )}
              >
                <Icon
                  weight={position === 0 ? "fill" : "regular"}
                  className="size-5"
                />
                {label}
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-3 p-4 sm:gap-5 sm:p-8">
            <span
              data-spot="title"
              className="self-start text-lead font-semibold sm:text-title"
            >
              Hi, Maya
            </span>
            <div className="flex gap-1.5">
              {STEPS.map((step, position) => (
                <span
                  key={step}
                  className={clsx(
                    "h-1.5 flex-1 rounded-full transition-colors duration-300 sm:h-2",
                    position < beat.done ? "bg-green" : "bg-surface-hover"
                  )}
                />
              ))}
            </div>
            <div className="rounded-card bg-surface p-4 sm:p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-small text-ink-soft">Due Friday</p>
                  <span className="text-body font-semibold sm:text-lead">
                    History essay
                  </span>
                </div>
                <motion.span
                  data-spot="split"
                  className="flex h-9 shrink-0 items-center rounded-control bg-orange px-3 text-small font-medium text-canvas"
                  animate={{
                    scale: beat.press && beat.you === "split" ? 0.94 : 1,
                  }}
                >
                  Break it down
                </motion.span>
              </div>
              <div className="mt-3 flex flex-col gap-2.5 sm:mt-5 sm:gap-4">
                {STEPS.map((step, position) => (
                  <div key={step} data-spot={`step-${position}`}>
                    <Appear
                      when={position < beat.steps}
                      className="flex items-center gap-3"
                    >
                      <span data-spot={`check-${position}`}>
                        <CheckMark checked={position < beat.done} />
                      </span>
                      <span
                        className={clsx(
                          position < beat.done && "text-ink-soft line-through"
                        )}
                      >
                        {step}
                      </span>
                    </Appear>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-4 px-4 py-1 sm:px-5 sm:py-0">
              <div data-spot="rest" className="flex items-center gap-3">
                <CheckMark checked={false} />
                <span className="flex-1">Biology reading</span>
                <span className="font-sub text-small text-ink-soft">
                  Monday
                </span>
              </div>
              <div className="flex items-center gap-3 max-sm:hidden">
                <CheckMark checked={false} />
                <span className="flex-1">Email the lab partner</span>
                <span className="font-sub text-small text-ink-soft">
                  Tuesday
                </span>
              </div>
            </div>
          </div>
        </div>

        <Cursor
          name="Fleent"
          tone="purple"
          scene={ref}
          spot={beat.fleent}
          pressing={false}
        />
        <Cursor
          name="You"
          tone="ink"
          scene={ref}
          spot={beat.you}
          pressing={beat.press ?? false}
        />
      </div>
    </div>
  )
}
