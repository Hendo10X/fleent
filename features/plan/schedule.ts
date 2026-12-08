import { byDueDate, KINDS, nextMove, type Task } from "@/features/tasks/model"
import { addDays, daysBetween, laterOf, type Day } from "@/lib/day"

/** One sitting: a step of a task, on the day it is best done. */
export type Session = { id: string; title: string; task: Task; on: Day }

export const SESSION_MINUTES = 30
/** Work is planned to finish this many days before it is due. */
const BUFFER = 2

/**
 * Works backwards from each due date, never past the daily limit. Nothing is
 * stored: the plan is worked out again from today every time, so a missed step
 * has simply already moved.
 */
export function schedule(
  tasks: Task[],
  today: Day,
  dailyMinutes: number
): Session[] {
  const perDay = Math.max(1, Math.floor(dailyMinutes / SESSION_MINUTES))
  const load = new Map<Day, number>()
  const hasRoom = (day: Day) => (load.get(day) ?? 0) < perDay

  const sessions = tasks
    .filter((task) => !task.done)
    .toSorted(byDueDate)
    .flatMap((task) => {
      const steps = task.steps.filter((step) => !step.done)
      const work = steps.length > 0 ? steps : [task]
      let earliest = today

      return work.map(({ id, title }, index): Session => {
        let on = laterOf(earliest, idealDay(task, index, work.length, today))
        while (!hasRoom(on) && on > earliest) on = addDays(on, -1)
        while (!hasRoom(on)) on = addDays(on, 1)
        load.set(on, (load.get(on) ?? 0) + 1)
        earliest = on
        return { id, title, task, on }
      })
    })
  return sessions.toSorted((a, b) => a.on.localeCompare(b.on))
}

/** Evenly spaced, at most two days apart, ending at the buffer. */
function idealDay(task: Task, index: number, count: number, today: Day): Day {
  if (task.dueOn === null) return today
  const finish = laterOf(today, addDays(task.dueOn, -BUFFER))
  const gap = Math.min(2, daysBetween(today, finish) / count)
  return addDays(finish, -Math.floor((count - 1 - index) * gap))
}

/** Tasks with more work left than days to do it in. */
export function atRisk(sessions: Session[]): Task[] {
  const late = sessions
    .filter(({ task, on }) => task.dueOn !== null && on > task.dueOn)
    .map(({ task }) => task)
  return [...new Set(late)]
}

export type Energy = "low" | "ok" | "high"

const MOST = 3

/** The next step of up to three tasks: soonest due, or easiest on a low day. */
export function pickToday(sessions: Session[], energy: Energy): Session[] {
  const seen = new Set<string>()
  const firsts = sessions
    .toSorted((a, b) => byDueDate(a.task, b.task))
    .filter(({ task, title }) => {
      if (seen.has(task.id) || title !== nextMove(task)) return false
      seen.add(task.id)
      return true
    })
  if (energy === "ok") return firsts.slice(0, MOST)

  const direction = energy === "low" ? 1 : -1
  return firsts
    .slice(0, MOST * 2)
    .toSorted(
      (a, b) =>
        direction * (KINDS[a.task.kind].effort - KINDS[b.task.kind].effort)
    )
    .slice(0, MOST)
}
