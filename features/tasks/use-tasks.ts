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
} from "@/features/tasks/model"
import type { Result } from "@/lib/result"

/** Shows each change at once, then lets the server's answer replace it. */
export function useTasks(saved: Task[]) {
  const [tasks, show] = useOptimistic(saved, applyChange)
  const [, startTransition] = useTransition()

  function commit(change: TaskChange, save: () => Promise<Result<unknown>>) {
    startTransition(async () => {
      show(change)
      const result = await save().catch(() => ({
        ok: false as const,
        error: "You're offline. That change wasn't saved.",
      }))
      if (!result.ok) toast.error(result.error)
    })
  }

  return {
    tasks,
    add(title: string) {
      const task = newTask(title)
      commit({ type: "add", task }, () =>
        actions.addTask({ id: task.id, title })
      )
    },
    remove(taskId: string) {
      commit({ type: "remove", taskId }, () => actions.removeTask({ taskId }))
    },
    setTask(taskId: string, done: boolean) {
      commit({ type: "set-task", taskId, done }, () =>
        actions.setTaskDone({ taskId, done })
      )
    },
    setStep(taskId: string, stepId: string, done: boolean) {
      commit({ type: "set-step", taskId, stepId, done }, () =>
        actions.setStepDone({ taskId, stepId, done })
      )
    },
    addSteps(taskId: string, titles: string[]) {
      const steps = titles.map(newStep)
      commit({ type: "add-steps", taskId, steps }, () =>
        actions.addSteps({
          taskId,
          steps: steps.map(({ id, title }) => ({ id, title })),
        })
      )
    },
  }
}

export type TaskStore = ReturnType<typeof useTasks>
