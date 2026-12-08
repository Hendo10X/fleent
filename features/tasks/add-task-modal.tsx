"use client"

import { useState } from "react"
import type { Course } from "@/features/courses/model"
import {
  KINDS,
  KIND_NAMES,
  type Kind,
  type TaskDraft,
} from "@/features/tasks/model"
import { Button } from "@/ui/button"
import { Field, Select } from "@/ui/field"
import { Modal } from "@/ui/modal"

export function AddTaskModal({
  open,
  onClose,
  courses,
  course,
  onAdd,
}: {
  open: boolean
  onClose: () => void
  courses: Course[]
  /** The course it starts on. */
  course?: Course
  onAdd: (draft: TaskDraft) => void
}) {
  const [title, setTitle] = useState("")
  const [dueOn, setDueOn] = useState("")
  const [kind, setKind] = useState<Kind>("essay")
  const [courseId, setCourseId] = useState(course?.id ?? "")

  return (
    <Modal open={open} onClose={onClose} title="What's due?">
      <form
        className="flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          onAdd({
            title: title.trim(),
            kind,
            dueOn: dueOn || null,
            course: courses.find(({ id }) => id === courseId) ?? null,
          })
          setTitle("")
          setDueOn("")
          onClose()
        }}
      >
        <Field
          autoFocus
          label="Name"
          placeholder="Lab report"
          maxLength={200}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <Field
            label="Due date"
            type="date"
            value={dueOn}
            onChange={(event) => setDueOn(event.target.value)}
          />
          <Select
            label="Type"
            value={kind}
            options={KIND_NAMES.map((name) => ({
              value: name,
              label: KINDS[name].label,
            }))}
            onChange={(event) => setKind(event.target.value as Kind)}
          />
        </div>
        {courses.length > 0 && (
          <Select
            label="Course"
            value={courseId}
            options={[
              { value: "", label: "No course" },
              ...courses.map(({ id, name }) => ({ value: id, label: name })),
            ]}
            onChange={(event) => setCourseId(event.target.value)}
          />
        )}
        <Button
          type="submit"
          size="lg"
          className="mt-2"
          disabled={!title.trim()}
        >
          Add it
        </Button>
      </form>
    </Modal>
  )
}
