"use client"

import { useState } from "react"
import { Add01Icon } from "@hugeicons/core-free-icons"
import type { Course } from "@/features/courses/model"
import { pickToday, schedule, type Energy } from "@/features/plan/schedule"
import { SyllabusScene } from "@/features/scenes/syllabus-scene"
import { Stage } from "@/features/scenes/stage"
import type { View } from "@/features/shell/preferences"
import { useView } from "@/features/shell/view-choice"
import { AddTaskModal } from "@/features/tasks/add-task-modal"
import { byDueDate, type Task } from "@/features/tasks/model"
import { TaskList } from "@/features/tasks/task-list"
import { useTasks } from "@/features/tasks/use-tasks"
import { AllDone } from "@/features/today/all-done"
import { StartCard } from "@/features/today/start-card"
import { WeekCard } from "@/features/today/week-card"
import type { Day } from "@/lib/day"
import { Button, ButtonLink } from "@/ui/button"
import { Choice } from "@/ui/choice"
import { Empty } from "@/ui/empty"
import { Icon } from "@/ui/icon"
import { Screen } from "@/ui/screen"
import { Tabs } from "@/ui/tabs"

const ENERGY: { value: Energy; label: string }[] = [
  { value: "low", label: "Low energy" },
  { value: "ok", label: "Okay" },
  { value: "high", label: "Full energy" },
]

export function TodayScreen({
  name,
  tasks: saved,
  courses,
  dailyMinutes,
  today,
  view: initialView,
}: {
  name: string
  tasks: Task[]
  courses: Course[]
  dailyMinutes: number
  today: Day
  view: View
}) {
  const store = useTasks(saved)
  const [energy, setEnergy] = useState<Energy>("ok")
  const [adding, setAdding] = useState(false)
  const [view, viewChoice] = useView(initialView)

  const open = store.tasks.filter((task) => !task.done).toSorted(byDueDate)
  const done = store.tasks.filter((task) => task.done)
  const picks = pickToday(schedule(open, today, dailyMinutes), energy)
  const list = (tasks: Task[]) => (
    <TaskList tasks={tasks} store={store} today={today} view={view} />
  )

  const energyChoice = (
    <Choice
      label="How's your energy?"
      value={energy}
      options={ENERGY}
      onChange={setEnergy}
    />
  )

  return (
    <Screen
      title={`Hi, ${name.trim().split(" ")[0]}`}
      actions={
        store.tasks.length > 0 && (
          <>
            <div className="max-sm:hidden">{energyChoice}</div>
            <Button variant="dark" onClick={() => setAdding(true)}>
              <Icon of={Add01Icon} className="size-4" />
              Add
            </Button>
          </>
        )
      }
    >
      <AddTaskModal
        open={adding}
        onClose={() => setAdding(false)}
        courses={courses}
        onAdd={store.add}
      />

      {store.tasks.length === 0 ? (
        <Empty
          picture={
            <Stage tone="orange">
              <SyllabusScene />
            </Stage>
          }
          title="Nothing to worry about yet"
          body="Add a syllabus and Fleent finds every deadline in it. Or add one thing yourself."
        >
          <ButtonLink size="lg" href="/dashboard/courses?add=1">
            Add a syllabus
          </ButtonLink>
          <Button size="lg" variant="plain" onClick={() => setAdding(true)}>
            Add one thing
          </Button>
        </Empty>
      ) : (
        <>
          <div className="-mb-4 sm:hidden">{energyChoice}</div>
          <div className="grid gap-3 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {picks.length > 0 ? (
                <StartCard session={picks[0]} />
              ) : (
                <AllDone />
              )}
            </div>
            <WeekCard tasks={open} today={today} />
          </div>

          <Tabs
            aside={viewChoice}
            tabs={[
              {
                name: "Up next",
                content:
                  picks.length > 0 ? (
                    list(picks.map(({ task }) => task))
                  ) : (
                    <Quiet>Your list is clear.</Quiet>
                  ),
              },
              {
                name: "Everything",
                count: open.length,
                content:
                  open.length > 0 ? list(open) : <Quiet>Nothing left.</Quiet>,
              },
              {
                name: "Done",
                content:
                  done.length > 0 ? (
                    list(done)
                  ) : (
                    <Quiet>What you finish lands here.</Quiet>
                  ),
              },
            ]}
          />
        </>
      )}
    </Screen>
  )
}

function Quiet({ children }: { children: React.ReactNode }) {
  return (
    <p className="rounded-card bg-surface px-4 py-10 text-center text-ink-soft">
      {children}
    </p>
  )
}
