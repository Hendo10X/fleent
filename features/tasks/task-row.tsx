"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { ListChecks, Trash } from "@phosphor-icons/react"
import { clsx } from "clsx"
import { BreakdownPanel } from "@/features/tasks/breakdown-panel"
import type { Task } from "@/features/tasks/model"
import type { TaskStore } from "@/features/tasks/use-tasks"
import { IconButton } from "@/ui/button"
import { Check } from "@/ui/check"

export function TaskRow({ task, store }: { task: Task; store: TaskStore }) {
  const [breakingDown, setBreakingDown] = useState(false)
  const canBreakDown = !task.done && task.steps.length === 0

  return (
    <div>
      <div className="flex min-h-12 items-center gap-3 pl-2">
        <Check
          checked={task.done}
          label={task.title}
          onChange={(done) => store.setTask(task.id, done)}
        />
        <Title done={task.done}>{task.title}</Title>
        <div className="flex">
          {canBreakDown && (
            <IconButton
              label={`Break down ${task.title}`}
              aria-expanded={breakingDown}
              onClick={() => setBreakingDown((open) => !open)}
            >
              <ListChecks className="size-5" />
            </IconButton>
          )}
          <IconButton
            label={`Delete ${task.title}`}
            onClick={() => store.remove(task.id)}
          >
            <Trash className="size-5" />
          </IconButton>
        </div>
      </div>

      <TaskDetails
        task={task}
        store={store}
        breakingDown={breakingDown && canBreakDown}
        onClose={() => setBreakingDown(false)}
      />
    </div>
  )
}

/** A task's steps, or the panel that suggests them. */
export function TaskDetails({
  task,
  store,
  breakingDown,
  onClose,
}: {
  task: Task
  store: TaskStore
  breakingDown: boolean
  onClose: () => void
}) {
  return (
    <>
      {task.steps.length > 0 && !task.done && (
        <ul className="pb-2">
          {task.steps.map((step) => (
            <li key={step.id} className="flex min-h-10 items-center gap-3 pl-2">
              <Check
                checked={step.done}
                label={step.title}
                onChange={(done) => store.setStep(task.id, step.id, done)}
              />
              <Title done={step.done}>{step.title}</Title>
            </li>
          ))}
        </ul>
      )}

      <AnimatePresence initial={false}>
        {breakingDown && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0, transition: { duration: 0.15 } }}
            className="overflow-hidden"
          >
            <BreakdownPanel
              title={task.title}
              onUse={(steps) => store.addSteps(task.id, steps)}
              onCancel={onClose}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Title({
  done,
  children,
}: {
  done: boolean
  children: React.ReactNode
}) {
  return (
    <span
      className={clsx(
        "min-w-0 flex-1 py-2 wrap-anywhere transition-colors",
        done && "text-ink-soft line-through"
      )}
    >
      {children}
    </span>
  )
}
