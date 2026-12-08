import Link from "next/link"
import { clsx } from "clsx"
import type { Task } from "@/features/tasks/model"
import {
  addDays,
  dayOfMonth,
  relativeDay,
  shortWeekday,
  type Day,
} from "@/lib/day"

/** The next seven days, and what's due in them. */
export function WeekCard({ tasks, today }: { tasks: Task[]; today: Day }) {
  const days = Array.from({ length: 7 }, (_, index) => addDays(today, index))
  const due = tasks.filter(
    ({ dueOn }) => dueOn !== null && days.includes(dueOn)
  )

  return (
    <section className="flex flex-col rounded-panel bg-surface p-6">
      <h2 className="text-lead">Due this week</h2>
      <ol className="mt-4 grid grid-cols-7 text-center">
        {days.map((day) => (
          <li key={day} className="flex flex-col items-center gap-1">
            <span className="text-small text-ink-soft">
              {shortWeekday(day).charAt(0)}
            </span>
            <span
              className={clsx(
                "flex size-8 items-center justify-center rounded-full font-medium tabular-nums",
                due.some(({ dueOn }) => dueOn === day)
                  ? "bg-yellow"
                  : day === today && "bg-surface-hover"
              )}
            >
              {dayOfMonth(day)}
            </span>
          </li>
        ))}
      </ol>
      {due.length === 0 ? (
        <p className="mt-auto pt-6 text-ink-soft">
          Nothing due. A good week to get ahead.
        </p>
      ) : (
        <ul className="mt-auto flex flex-col gap-2 pt-6">
          {due.slice(0, 3).map(({ id, title, dueOn }) => (
            <li key={id}>
              <Link
                href={`/dashboard/focus?task=${id}`}
                className="flex justify-between gap-4 rounded-control"
              >
                <span className="truncate font-medium">{title}</span>
                <span className="shrink-0 text-ink-soft">
                  {dueOn && relativeDay(dueOn, today)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
