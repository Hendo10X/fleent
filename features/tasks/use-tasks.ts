"use client"

import { useOptimistic, useTransition } from "react"
import { toast } from "sonner"
import * as actions from "@/features/tasks/actions"
import {
  applyChange,
  newStep,
  newTask,
  type Task,
  type TaskChange,
  type TaskDraft,
} from "@/features/tasks/model"
import type { Result } from "@/lib/result"

/** Shows each change at once, then lets the server's answer replace it. */
export function useTasks(saved: Task[]) {
  const [tasks, show] = useOptimistic(saved, applyChange)
  const [, startTransition] = useTransition()

  function commit(
    change: TaskChange,
    save: () => Promise<Result<unknown>>,
    done?: { message: string; undo?: () => void }
  ) {
    startTransition(async () => {
      show(change)
      const result = await save().catch(() => ({
        ok: false as const,
        error: "You're offline. That change wasn't saved.",
      }))
      if (!result.ok) {
        toast.error(result.error)
        return
      }
      if (done) {
        toast.success(done.message, {
          action: done.undo && { label: "Undo", onClick: done.undo },
        })
      }
    })
  }

  function setTask(taskId: string, done: boolean) {
    commit(
      { type: "set-task", taskId, done },
      () => actions.setTaskDone({ taskId, done }),
      done
        ? {
            message: "Done. Nice work.",
            undo: () => setTask(taskId, false),
          }
        : { message: "Back on your list" }
    )
  }

  return {
    tasks,
    add(draft: TaskDraft) {
      const task = newTask(draft)
      const { id, title, kind, dueOn, course } = task
      commit(
        { type: "add", task },
        () =>
          actions.addTask({
            id,
            title,
            kind,
            dueOn,
            courseId: course?.id ?? null,
          }),
        { message: "Added to your plan" }
      )
    },
    remove(taskId: string) {
      commit({ type: "remove", taskId }, () => actions.removeTask({ taskId }), {
        message: "Deleted",
      })
    },
    setTask,
    setStep(taskId: string, stepId: string, done: boolean) {
      commit({ type: "set-step", taskId, stepId, done }, () =>
        actions.setStepDone({ taskId, stepId, done })
      )
    },
    addSteps(taskId: string, titles: string[]) {
      const steps = titles.map(newStep)
      commit(
        { type: "add-steps", taskId, steps },
        () =>
          actions.addSteps({
            taskId,
            steps: steps.map(({ id, title }) => ({ id, title })),
          }),
        { message: "Steps added" }
      )
    },
  }
}

export type TaskStore = ReturnType<typeof useTasks>
