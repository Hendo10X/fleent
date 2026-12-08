import Link from "next/link"
import { SESSION_MINUTES, type Session } from "@/features/plan/schedule"
import { ReplanScene } from "@/features/scenes/replan-scene"
import { Stage } from "@/features/scenes/stage"
import { addDays, relativeDay, shortDate, type Day } from "@/lib/day"
import { ButtonLink } from "@/ui/button"
import { Empty } from "@/ui/empty"
import { Screen } from "@/ui/screen"
import { Tabs } from "@/ui/tabs"

/** Read-only on purpose: planning is Fleent's job. */
export function PlanScreen({
  sessions,
  today,
}: {
  sessions: Session[]
  today: Day
}) {
  if (sessions.length === 0) {
    return (
      <Screen title="Plan">
        <Empty
          picture={
            <Stage tone="purple">
              <ReplanScene />
            </Stage>
          }
          title="Your plan makes itself"
          body="Add something due and it spreads across your days. Miss one and it moves."
        >
          <ButtonLink size="lg" href="/dashboard/courses?add=1">
            Add a syllabus
          </ButtonLink>
        </Empty>
      </Screen>
    )
  }

  const nextWeek = addDays(today, 7)
  const later = addDays(today, 14)
  const between = (from: Day, to: Day) =>
    sessions.filter(({ on }) => on >= from && on < to)

  return (
    <Screen title="Plan">
      <Tabs
        tabs={[
          {
            name: "This week",
            content: <Days sessions={between(today, nextWeek)} today={today} />,
          },
          {
            name: "Next week",
            content: <Days sessions={between(nextWeek, later)} today={today} />,
          },
          {
            name: "Later",
            content: <Days sessions={between(later, "9999")} today={today} />,
          },
        ]}
      />
    </Screen>
  )
}

function Days({ sessions, today }: { sessions: Session[]; today: Day }) {
  if (sessions.length === 0) {
    return (
      <p className="rounded-card bg-surface px-4 py-10 text-center text-ink-soft">
        Nothing planned. Enjoy it.
      </p>
    )
  }
  const days = [...new Set(sessions.map(({ on }) => on))]
  return (
    <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {days.map((day) => {
        const todays = sessions.filter(({ on }) => on === day)
        return (
          <li key={day} className="rounded-card bg-surface p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lead">{relativeDay(day, today)}</h2>
              <span className="text-small text-ink-soft">
                {todays.length * SESSION_MINUTES} min
              </span>
            </div>
            <ul className="mt-3 flex flex-col gap-3">
              {todays.map(({ id, title, task }) => (
                <li key={id}>
                  <Link
                    href={`/dashboard/focus?task=${task.id}`}
                    className="block rounded-control"
                  >
                    <span className="block font-medium wrap-anywhere">
                      {title}
                    </span>
                    <span className="block font-sub text-small text-ink-soft">
                      {title !== task.title && task.title}
                      {title !== task.title && task.dueOn && ", "}
                      {task.dueOn && `due ${shortDate(task.dueOn)}`}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        )
      })}
    </ol>
  )
}
