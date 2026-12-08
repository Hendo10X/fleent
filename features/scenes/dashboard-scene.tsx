"use client"

import { AnimatePresence, motion } from "motion/react"
import {
  Add01Icon,
  ArrowDown01Icon,
  BookOpen01Icon,
  Calendar03Icon,
  GridViewIcon,
  Home01Icon,
  ListViewIcon,
  Notification03Icon,
  PlugSocketIcon,
  Search01Icon,
  Timer01Icon,
} from "@hugeicons/core-free-icons"
import { clsx } from "clsx"
import { Cursor } from "@/features/scenes/cursor"
import { useBeats } from "@/features/scenes/use-beats"
import { CheckMark } from "@/ui/check"
import { Icon, type IconShape } from "@/ui/icon"
import { easeSnap } from "@/ui/motion-root"

type Beat = {
  length: number
  you: string
  fleent?: string
  press?: boolean
  /** How much work Fleent has set out. */
  planned: number
  view?: "list"
  done?: boolean
}

/** Fleent lays out the work, you look it over, tick one off and start. */
const BEATS: Beat[] = [
  { length: 1200, you: "title", planned: 0 },
  { length: 700, you: "title", fleent: "card-0", planned: 0 },
  { length: 700, you: "title", fleent: "card-1", planned: 1 },
  { length: 700, you: "title", fleent: "card-2", planned: 2 },
  { length: 900, you: "title", planned: 3 },
  { length: 1000, you: "list", planned: 3 },
  { length: 250, you: "list", press: true, planned: 3, view: "list" },
  { length: 1300, you: "list", planned: 3, view: "list" },
  { length: 900, you: "grid", planned: 3, view: "list" },
  { length: 250, you: "grid", press: true, planned: 3 },
  { length: 900, you: "grid", planned: 3 },
  { length: 1000, you: "check-0", planned: 3 },
  { length: 250, you: "check-0", press: true, planned: 3, done: true },
  { length: 1300, you: "check-0", planned: 3, done: true },
  { length: 1000, you: "start", planned: 3, done: true },
  { length: 250, you: "start", press: true, planned: 3, done: true },
  { length: 2600, you: "start", planned: 3, done: true },
]
const LENGTHS = BEATS.map((beat) => beat.length)

const WORK = [
  { title: "Chapter 9", course: "History", due: "Due tomorrow" },
  { title: "History essay", course: "History", due: "Due Friday" },
  { title: "Lab report", course: "Biology", due: "Due Monday" },
]

const NAV: { label: string; icon: IconShape }[] = [
  { label: "Today", icon: Home01Icon },
  { label: "Plan", icon: Calendar03Icon },
  { label: "Courses", icon: BookOpen01Icon },
  { label: "Focus", icon: Timer01Icon },
  { label: "Integrations", icon: PlugSocketIcon },
]

export function DashboardScene() {
  const { ref, beat: index } = useBeats(LENGTHS)
  const beat = BEATS[index]
  const pressed = (spot: string) => Boolean(beat.press && beat.you === spot)

  return (
    <div
      aria-hidden
      inert
      className="w-full overflow-hidden rounded-panel bg-linear-to-b from-orange to-orange bg-no-repeat p-5 text-left text-small select-none sm:bg-size-[100%_calc(100%-2px)] sm:px-12 sm:pt-16 sm:pb-0"
    >
      <div ref={ref} className="relative mx-auto max-w-3xl">
        <div className="flex overflow-hidden rounded-card bg-surface sm:h-120 sm:rounded-b-none">
          <MiniSidebar notices={beat.done ? 1 : 2} />

          <div className="flex min-w-0 flex-1 flex-col gap-3 bg-canvas p-4 sm:mt-2 sm:rounded-tl-card sm:p-5">
            <div className="flex items-center justify-between">
              <span
                data-spot="title"
                className="text-lead font-semibold sm:text-title"
              >
                Hi, Maya
              </span>
              <span className="flex h-8 items-center gap-1.5 rounded-control bg-ink px-3 font-medium text-canvas">
                <Icon of={Add01Icon} className="size-4" />
                Add
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-[1fr_11rem]">
              <StartHere done={beat.done ?? false} pressed={pressed("start")} />
              <MiniWeek />
            </div>

            <div className="flex items-center justify-between">
              <span className="rounded-control bg-surface px-3 py-1.5 font-medium">
                Up next
              </span>
              <div className="flex rounded-control bg-surface p-1">
                {(
                  [
                    ["grid", GridViewIcon],
                    ["list", ListViewIcon],
                  ] as const
                ).map(([view, icon]) => (
                  <motion.span
                    key={view}
                    data-spot={view}
                    className={clsx(
                      "rounded-control p-1.5",
                      view === (beat.view ?? "grid")
                        ? "bg-canvas"
                        : "text-ink-soft"
                    )}
                    animate={{ scale: pressed(view) ? 0.9 : 1 }}
                  >
                    <Icon of={icon} className="size-4" />
                  </motion.span>
                ))}
              </div>
            </div>

            <div
              className={clsx(
                "grid h-32 content-start overflow-hidden sm:h-36",
                beat.view === "list"
                  ? "grid-cols-1 gap-1"
                  : "grid-cols-2 gap-3 sm:grid-cols-3"
              )}
            >
              {WORK.map((work, position) => (
                <div
                  key={work.title}
                  data-spot={`card-${position}`}
                  className={clsx(
                    "overflow-hidden",
                    position === 2 && beat.view !== "list" && "max-sm:hidden"
                  )}
                >
                  <motion.div
                    initial={false}
                    animate={{ y: position < beat.planned ? "0%" : "110%" }}
                    transition={{ duration: 0.4, ease: easeSnap }}
                  >
                    <Work
                      {...work}
                      position={position}
                      list={beat.view === "list"}
                      done={position === 0 && (beat.done ?? false)}
                    />
                  </motion.div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Cursor
          name="Fleent"
          tone="purple"
          scene={ref}
          spot={beat.fleent ?? "rest"}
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

function MiniSidebar({ notices }: { notices: number }) {
  return (
    <div className="hidden w-46 shrink-0 flex-col gap-3 p-3 sm:flex">
      <div className="flex items-center gap-2 px-1">
        <span className="flex size-6 items-center justify-center rounded-full bg-yellow font-semibold">
          M
        </span>
        <span className="font-semibold">Maya</span>
        <Icon of={ArrowDown01Icon} className="size-3.5 text-ink-soft" />
        <span className="relative ml-auto p-1.5">
          <Icon of={Notification03Icon} className="size-4.5" />
          <motion.span
            key={notices}
            className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-orange text-[10px] leading-none font-semibold text-canvas"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {notices}
          </motion.span>
        </span>
      </div>
      <div className="flex h-8 items-center gap-2.5 rounded-control bg-surface-hover px-2.5 font-medium text-ink-soft">
        <Icon of={Search01Icon} className="size-4.5" />
        Search
      </div>
      <div className="flex flex-col gap-0.5">
        {NAV.map(({ label, icon }, position) => (
          <div key={label}>
            <div
              className={clsx(
                "flex h-8 items-center gap-2.5 rounded-control px-2.5 font-medium",
                position === 0 ? "bg-surface-hover" : "text-ink-soft"
              )}
            >
              <Icon
                of={icon}
                className={clsx("size-4.5", position === 0 && "text-orange")}
              />
              {label}
            </div>
            {label === "Courses" &&
              ["Biology", "History"].map((course) => (
                <div
                  key={course}
                  className="flex h-7 items-center pl-9.5 font-medium text-ink-soft"
                >
                  {course}
                </div>
              ))}
          </div>
        ))}
      </div>
      <div className="mt-auto rounded-card bg-canvas p-3">
        <p className="text-ink-soft">New</p>
        <span className="font-semibold">See it in your calendar</span>
      </div>
    </div>
  )
}

function StartHere({ done, pressed }: { done: boolean; pressed: boolean }) {
  const [task, step] = done
    ? ["History essay", "Write one messy sentence"]
    : ["Chapter 9", "Skim the headings"]
  return (
    <div
      data-spot="rest"
      className="flex h-36 flex-col justify-between rounded-card bg-orange p-4 text-canvas"
    >
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={task}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            exit={{ y: "-110%", transition: { duration: 0.2 } }}
            transition={{ duration: 0.4, ease: easeSnap }}
          >
            <p>{task}</p>
            <span className="block text-lead font-semibold sm:text-[22px] sm:leading-7">
              {step}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.span
        data-spot="start"
        className="flex h-8 items-center self-start rounded-control bg-canvas px-3 font-medium text-ink"
        animate={{ scale: pressed ? 0.94 : 1 }}
      >
        Just start
      </motion.span>
    </div>
  )
}

function MiniWeek() {
  return (
    <div className="rounded-card bg-surface p-4 max-md:hidden">
      <span className="font-semibold">Due this week</span>
      <div className="mt-3 grid grid-cols-4 gap-y-1 text-center font-medium tabular-nums">
        {[8, 9, 10, 11, 12, 13, 14].map((day) => (
          <span
            key={day}
            className={clsx(
              "mx-auto flex size-7 items-center justify-center rounded-full",
              [9, 11, 14].includes(day) && "bg-yellow"
            )}
          >
            {day}
          </span>
        ))}
      </div>
    </div>
  )
}

function Work({
  title,
  course,
  due,
  position,
  list,
  done,
}: (typeof WORK)[number] & { position: number; list: boolean; done: boolean }) {
  const name = (
    <span
      className={clsx(
        "font-semibold",
        list && "flex-1",
        done && "text-ink-soft line-through"
      )}
    >
      {title}
    </span>
  )
  const check = (
    <span data-spot={`check-${position}`} className="w-6">
      <CheckMark checked={done} />
    </span>
  )
  if (list) {
    return (
      <div className="flex h-9 items-center gap-3 rounded-control bg-surface px-3">
        {check}
        {name}
        <span className="text-ink-soft">{due}</span>
      </div>
    )
  }
  return (
    <div className="flex h-32 flex-col rounded-card bg-surface p-3">
      <span className="flex items-center gap-2 text-ink-soft">
        {check}
        {course}
      </span>
      <span className="mt-auto text-body">{name}</span>
      <span className="text-ink-soft">{done ? "Done" : due}</span>
    </div>
  )
}
