import { atRisk, SESSION_MINUTES, type Session } from "@/features/plan/schedule"
import type { Task } from "@/features/tasks/model"
import { daysBetween, type Day } from "@/lib/day"

export type Notice = { id: string; title: string; body: string; href: string }

/** Only what can be acted on today, each with one thing to do about it. */
export function noticesFor(
  tasks: Task[],
  sessions: Session[],
  today: Day
): Notice[] {
  const risky = new Set(atRisk(sessions))

  return tasks.flatMap((task): Notice[] => {
    if (task.done || task.dueOn === null) return []
    const away = daysBetween(today, task.dueOn)
    const href = `/dashboard/focus?task=${task.id}`

    if (away < 0) {
      return [
        {
          id: `past:${task.id}:${task.dueOn}`,
          title: `Did ${task.title} go in?`,
          body: "Mark it done, or pick it back up.",
          href,
        },
      ]
    }
    if (risky.has(task)) {
      return [
        {
          id: `risk:${task.id}:${today}`,
          title: `${task.title} needs a little time`,
          body: `${SESSION_MINUTES} minutes today helps. Do it?`,
          href,
        },
      ]
    }
    if (away <= 2) {
      return [
        {
          id: `soon:${task.id}:${task.dueOn}`,
          title: `${task.title} is due ${["today", "tomorrow", "in two days"][away]}`,
          body: "Open it and do the next step.",
          href,
        },
      ]
    }
    return []
  })
}
