"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Add01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons"
import type { Course } from "@/features/courses/model"
import { OutlineScene } from "@/features/scenes/outline-scene"
import { Stage } from "@/features/scenes/stage"
import type { View } from "@/features/shell/preferences"
import { useView } from "@/features/shell/view-choice"
import { SyllabusImport } from "@/features/syllabus/syllabus-import"
import { byDueDate, type Task } from "@/features/tasks/model"
import { dueLabel, type Day } from "@/lib/day"
import { Button } from "@/ui/button"
import { Empty } from "@/ui/empty"
import { Icon } from "@/ui/icon"
import { Modal } from "@/ui/modal"
import { Screen } from "@/ui/screen"

export function CoursesScreen({
  courses,
  tasks,
  today,
  view: initialView,
  adding: startAdding,
}: {
  courses: Course[]
  tasks: Task[]
  today: Day
  view: View
  adding: boolean
}) {
  const router = useRouter()
  const [adding, setAdding] = useState(startAdding)
  const [view, viewChoice] = useView(initialView)

  function close() {
    setAdding(false)
    if (startAdding) router.replace("/dashboard/courses")
  }

  return (
    <Screen
      title="Courses"
      actions={
        courses.length > 0 && (
          <>
            {viewChoice}
            <Button variant="dark" onClick={() => setAdding(true)}>
              <Icon of={Add01Icon} className="size-4" />
              Add course
            </Button>
          </>
        )
      }
    >
      <Modal open={adding} onClose={close} title="Add a course">
        <SyllabusImport onSaved={close} />
      </Modal>

      {courses.length === 0 ? (
        <Empty
          picture={
            <Stage tone="purple">
              <OutlineScene />
            </Stage>
          }
          title="Bring your syllabus"
          body="Fleent reads it once, finds every deadline, and you check the dates."
        >
          <Button size="lg" onClick={() => setAdding(true)}>
            Add a course
          </Button>
        </Empty>
      ) : (
        <ul
          className={
            view === "grid"
              ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              : "flex flex-col gap-1"
          }
        >
          {courses.map((course) => {
            const open = tasks
              .filter((task) => task.course?.id === course.id && !task.done)
              .toSorted(byDueDate)
            return (
              <li key={course.id}>
                <CourseLink
                  course={course}
                  left={open.length}
                  next={open.at(0)}
                  today={today}
                  view={view}
                />
              </li>
            )
          })}
        </ul>
      )}
    </Screen>
  )
}

function CourseLink({
  course,
  left,
  next,
  today,
  view,
}: {
  course: Course
  left: number
  next: Task | undefined
  today: Day
  view: View
}) {
  const href = `/dashboard/courses/${course.id}`
  const summary = left === 0 ? "All caught up" : `${left} to go`
  const when = next?.dueOn && dueLabel(next.dueOn, today)

  if (view === "list") {
    return (
      <Link
        href={href}
        className="-mx-2 flex min-h-14 press items-center gap-4 rounded-control px-2 hover:bg-surface"
      >
        <span className="min-w-0 flex-1 truncate font-medium">
          {course.name}
        </span>
        <span className="w-28 text-small text-ink-soft">{summary}</span>
        <span className="w-32 text-small font-medium max-sm:hidden">
          {when}
        </span>
        <Icon of={ArrowRight01Icon} className="size-5 text-ink-soft" />
      </Link>
    )
  }
  return (
    <Link
      href={href}
      className="flex min-h-44 press flex-col justify-between gap-6 rounded-card bg-surface p-5 hover:bg-surface-hover"
    >
      <div>
        <h2 className="text-lead wrap-anywhere">{course.name}</h2>
        <p className="mt-0.5 text-small text-ink-soft">{summary}</p>
      </div>
      {next && (
        <div className="text-small">
          <span className="block truncate font-medium">{next.title}</span>
          <span className="text-ink-soft">{when ?? "No date yet"}</span>
        </div>
      )}
    </Link>
  )
}
