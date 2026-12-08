import { z } from "zod"

export const LENGTHS = { min: 10, max: 50, step: 5, initial: 25 } as const

const minutes = z.number().int().min(LENGTHS.min).max(LENGTHS.max)

/** Each state carries only what it needs, so a running clock always has an end. */
export const Timer = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("ready"), minutes }),
  z.object({ kind: z.literal("running"), minutes, endsAt: z.number() }),
  z.object({ kind: z.literal("paused"), minutes, leftMs: z.number().min(0) }),
  z.object({ kind: z.literal("stopped"), minutes }),
])
export type Timer = z.infer<typeof Timer>

export type TimerEvent =
  | { type: "restore"; timer: Timer }
  | { type: "adjust"; by: number }
  | { type: "start"; now: number }
  | { type: "pause"; now: number }
  | { type: "stop" }
  | { type: "reset" }

export const readyTimer: Timer = { kind: "ready", minutes: LENGTHS.initial }

export function timerReducer(timer: Timer, event: TimerEvent): Timer {
  switch (event.type) {
    case "restore":
      return event.timer
    case "adjust":
      if (timer.kind !== "ready") return timer
      return { ...timer, minutes: clamp(timer.minutes + event.by) }
    case "start":
      if (timer.kind === "running") return timer
      return {
        kind: "running",
        minutes: timer.minutes,
        endsAt: event.now + leftMs(timer, event.now),
      }
    case "pause":
      if (timer.kind !== "running") return timer
      return {
        kind: "paused",
        minutes: timer.minutes,
        leftMs: leftMs(timer, event.now),
      }
    case "stop":
      return { kind: "stopped", minutes: timer.minutes }
    case "reset":
      return { kind: "ready", minutes: timer.minutes }
  }
}

export function leftMs(timer: Timer, now: number): number {
  switch (timer.kind) {
    case "running":
      return Math.max(0, timer.endsAt - now)
    case "paused":
      return timer.leftMs
    case "ready":
    case "stopped":
      return timer.minutes * 60_000
  }
}

export function clockFace(ms: number): string {
  const seconds = Math.ceil(ms / 1000)
  const pad = (n: number) => String(n).padStart(2, "0")
  return `${pad(Math.floor(seconds / 60))}:${pad(seconds % 60)}`
}

function clamp(value: number) {
  return Math.min(LENGTHS.max, Math.max(LENGTHS.min, value))
}
