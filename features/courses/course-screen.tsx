"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import {
  Add01Icon,
  Delete02Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { removeCourse } from "@/features/courses/actions"
import type { Course } from "@/features/courses/model"
import { StepsScene } from "@/features/scenes/steps-scene"
import { Stage } from "@/features/scenes/stage"
import type { View } from "@/features/shell/preferences"
import { useView } from "@/features/shell/view-choice"
import { AddTaskModal } from "@/features/tasks/add-task-modal"
import { byDueDate, type Task } from "@/features/tasks/model"
import { TaskList } from "@/features/tasks/task-list"
import { useTasks } from "@/features/tasks/use-tasks"
import type { Day } from "@/lib/day"
import { Button, IconButton } from "@/ui/button"
import { Empty } from "@/ui/empty"
import { Icon } from "@/ui/icon"
import { Menu, MenuItem } from "@/ui/menu"
import { Modal } from "@/ui/modal"
import { Screen } from "@/ui/screen"
import { Tabs } from "@/ui/tabs"

export function CourseScreen({
  course,
  tasks: saved,
  today,
  view: initialView,
}: {
  course: Course
  tasks: Task[]
  today: Day
  view: View
}) {
  const router = useRouter()
  const store = useTasks(saved)
  const [adding, setAdding] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [pending, startTransition] = useTransition()
  const [view, viewChoice] = useView(initialView)

  const tasks = store.tasks
    .filter((task) => task.course?.id === course.id)
    .toSorted(byDueDate)
  const list = (done: boolean, none: string) => {
    const shown = tasks.filter((task) => task.done === done)
    return shown.length > 0 ? (
      <TaskList tasks={shown} store={store} today={today} view={view} />
    ) : (
      <p className="rounded-card bg-surface px-4 py-10 text-center text-ink-soft">
        {none}
      </p>
    )
  }

  return (
    <Screen
      title={course.name}
      actions={
        <>
          <Button variant="dark" onClick={() => setAdding(true)}>
            <Icon of={Add01Icon} className="size-4" />
            Add
          </Button>
          <Menu
            trigger={
              <IconButton label="More for this course">
                <Icon of={MoreHorizontalIcon} />
              </IconButton>
            }
          >
            <MenuItem icon={Delete02Icon} onClick={() => setDeleting(true)}>
              Delete course
            </MenuItem>
          </Menu>
        </>
      }
    >
      <AddTaskModal
        open={adding}
        onClose={() => setAdding(false)}
        courses={[course]}
        course={course}
        onAdd={store.add}
      />
      <Modal
        open={deleting}
        onClose={() => setDeleting(false)}
        title={`Delete ${course.name}?`}
      >
        <p className="text-ink-soft">
          Its assignments and drafts go with it. This can&apos;t be undone.
        </p>
        <div className="mt-6 flex gap-2">
          <Button
            size="lg"
            variant="danger"
            pending={pending}
            onClick={() =>
              startTransition(async () => {
                const result = await removeCourse({ courseId: course.id })
                if (!result.ok) {
                  toast.error(result.error)
                  return
                }
                toast.success("Course deleted")
                router.push("/dashboard/courses")
              })
            }
          >
            Delete
          </Button>
          <Button size="lg" variant="quiet" onClick={() => setDeleting(false)}>
            Keep it
          </Button>
        </div>
      </Modal>

      {tasks.length === 0 ? (
        <Empty
          picture={
            <Stage tone="yellow">
              <StepsScene />
            </Stage>
          }
          title="What's due first?"
          body="Add one assignment. Fleent splits it into steps small enough to start."
        >
          <Button size="lg" onClick={() => setAdding(true)}>
            Add an assignment
          </Button>
        </Empty>
      ) : (
        <Tabs
          aside={viewChoice}
          tabs={[
            { name: "To do", content: list(false, "All caught up.") },
            {
              name: "Done",
              content: list(true, "What you finish lands here."),
            },
          ]}
        />
      )}
    </Screen>
  )
}
