"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { AddTask } from "@/features/tasks/add-task"
import { nextMove, type Task } from "@/features/tasks/model"
import { Overview, Shortcuts } from "@/features/tasks/overview"
import { TaskDetails, TaskRow } from "@/features/tasks/task-row"
import { useTasks, type TaskStore } from "@/features/tasks/use-tasks"
import { Button, ButtonLink } from "@/ui/button"
import { Disclosure } from "@/ui/disclosure"
import { Screen } from "@/ui/screen"

/** Three at most are ever in view: one to start and two after it. */
const UP_NEXT = 2

export function TodayScreen({
  name,
  tasks: saved,
}: {
  name: string
  tasks: Task[]
}) {
  const store = useTasks(saved)
  const open = store.tasks.filter((task) => !task.done)
  const done = store.tasks.filter((task) => task.done)
  const [first, ...rest] = open

  return (
    <Screen wide title={`Hi, ${name.trim().split(" ")[0]}`}>
      <Overview tasks={store.tasks} />

      {first ? (
        <StartHere key={first.id} task={first} store={store} />
      ) : (
        <div>
          <h2 className="text-lead">
            {done.length > 0 ? "That's everything." : "What's due first?"}
          </h2>
          <p className="mt-1 text-ink-soft">
            {done.length > 0
              ? "Close the laptop. Add the next thing whenever it comes up."
              : "Add one thing. Fleent can split it into steps small enough to start."}
          </p>
        </div>
      )}

      <div className="grid gap-8 md:grid-cols-[1fr_15rem] md:gap-12">
        <div className="flex min-w-0 flex-col gap-6">
          <AddTask onAdd={store.add} />
          <TaskGroup
            title="After that"
            tasks={rest.slice(0, UP_NEXT)}
            store={store}
          />
          <HiddenGroup
            title="Later"
            tasks={rest.slice(UP_NEXT)}
            store={store}
          />
          <HiddenGroup title="Done" tasks={done} store={store} />
        </div>
        <Shortcuts />
      </div>
    </Screen>
  )
}

function StartHere({ task, store }: { task: Task; store: TaskStore }) {
  const [breakingDown, setBreakingDown] = useState(false)
  const move = nextMove(task)
  const canBreakDown = task.steps.length === 0

  return (
    <section className="flex flex-col gap-6 rounded-panel bg-surface p-6">
      <div>
        <p className="text-ink-soft">
          {move === task.title ? "Start here" : task.title}
        </p>
        <h2 className="mt-1 text-title wrap-anywhere">{move}</h2>
      </div>
      <div className="flex flex-wrap gap-2">
        <ButtonLink
          size="lg"
          href={`/dashboard/focus?task=${task.id}&start=1`}
          className="max-sm:w-full"
        >
          Just start
        </ButtonLink>
        {canBreakDown && (
          <Button
            size="lg"
            variant="plain"
            aria-expanded={breakingDown}
            onClick={() => setBreakingDown((open) => !open)}
          >
            Break it down
          </Button>
        )}
        <Button
          size="lg"
          variant="plain"
          onClick={() => store.setTask(task.id, true)}
        >
          Done
        </Button>
      </div>
      <TaskDetails
        task={task}
        store={store}
        breakingDown={breakingDown && canBreakDown}
        onClose={() => setBreakingDown(false)}
      />
    </section>
  )
}

function TaskGroup({
  title,
  tasks,
  store,
}: {
  title?: string
  tasks: Task[]
  store: TaskStore
}) {
  if (tasks.length === 0) return null
  return (
    <section>
      {title && <h2 className="mb-2 text-lead">{title}</h2>}
      <ul className="-mx-2 flex flex-col">
        <AnimatePresence initial={false} mode="popLayout">
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <TaskRow task={task} store={store} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </section>
  )
}

function HiddenGroup(props: {
  title: string
  tasks: Task[]
  store: TaskStore
}) {
  if (props.tasks.length === 0) return null
  return (
    <Disclosure
      title={
        <h2 className="text-lead">
          {props.title}{" "}
          <span className="font-normal text-ink-soft">
            {props.tasks.length}
          </span>
        </h2>
      }
    >
      <TaskGroup tasks={props.tasks} store={props.store} />
    </Disclosure>
  )
}
