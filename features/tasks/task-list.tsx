"use client"

import Link from "next/link"
import { AnimatePresence, motion } from "motion/react"
import {
  ArrowRight01Icon,
  Delete02Icon,
  MoreHorizontalIcon,
} from "@hugeicons/core-free-icons"
import { clsx } from "clsx"
import type { View } from "@/features/shell/preferences"
import { nextMove, type Task } from "@/features/tasks/model"
import type { TaskStore } from "@/features/tasks/use-tasks"
import { dueLabel, type Day } from "@/lib/day"
import { IconButton } from "@/ui/button"
import { Check } from "@/ui/check"
import { Icon } from "@/ui/icon"
import { Menu, MenuItem, MenuLink } from "@/ui/menu"

/** The same work as cards or as rows. */
export function TaskList({
  tasks,
  store,
  today,
  view,
}: {
  tasks: Task[]
  store: TaskStore
  today: Day
  view: View
}) {
  const Item = view === "grid" ? TaskCard : TaskRow
  return (
    <ul
      className={clsx(
        view === "grid"
          ? "grid gap-3 sm:grid-cols-2 xl:grid-cols-3"
          : "flex flex-col gap-1"
      )}
    >
      <AnimatePresence initial={false} mode="popLayout">
        {tasks.map((task) => (
          <motion.li
            key={task.id}
            layout="position"
            exit={{ scale: 0.9, opacity: 0 }}
          >
            <Item task={task} store={store} today={today} />
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
  )
}

type ItemProps = { task: Task; store: TaskStore; today: Day }

const workspace = (task: Task) => `/dashboard/focus?task=${task.id}`

function TaskCard({ task, store, today }: ItemProps) {
  const done = task.steps.filter((step) => step.done).length
  return (
    <article className="flex h-full min-h-44 flex-col rounded-card bg-surface p-4">
      <div className="flex items-center gap-3">
        <Check
          checked={task.done}
          label={task.title}
          onChange={(next) => store.setTask(task.id, next)}
        />
        <span className="min-w-0 flex-1 truncate font-sub text-small text-ink-soft">
          {task.course?.name}
        </span>
        <TaskMenu task={task} store={store} />
      </div>
      <Link href={workspace(task)} className="mt-3 flex-1 rounded-control">
        <h3
          className={clsx(
            "text-lead wrap-anywhere",
            task.done && "text-ink-soft line-through"
          )}
        >
          {task.title}
        </h3>
        <NextMove task={task} />
      </Link>
      <div className="mt-4 flex items-center justify-between gap-4 text-small font-medium">
        <Due task={task} today={today} />
        {task.steps.length > 0 && (
          <div
            role="img"
            aria-label={`${done} of ${task.steps.length} steps done`}
            className="flex gap-1"
          >
            {task.steps.map((step, index) => (
              <span
                key={step.id}
                className={clsx(
                  "h-1.5 w-4 rounded-full transition-colors",
                  index < done ? "bg-orange" : "bg-surface-hover"
                )}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}

function TaskRow({ task, store, today }: ItemProps) {
  return (
    <div className="-mx-2 flex min-h-14 items-center gap-3 rounded-control px-2 hover:bg-surface">
      <Check
        checked={task.done}
        label={task.title}
        onChange={(next) => store.setTask(task.id, next)}
      />
      <Link href={workspace(task)} className="min-w-0 flex-1 py-2">
        <span
          className={clsx(
            "block truncate font-medium",
            task.done && "text-ink-soft line-through"
          )}
        >
          {task.title}
        </span>
        <NextMove task={task} />
      </Link>
      <span className="w-40 truncate font-sub text-small text-ink-soft max-lg:hidden">
        {task.course?.name}
      </span>
      <span className="shrink-0 text-small font-medium whitespace-nowrap sm:w-32">
        <Due task={task} today={today} />
      </span>
      <TaskMenu task={task} store={store} />
    </div>
  )
}

function NextMove({ task }: { task: Task }) {
  const move = nextMove(task)
  if (task.done || move === task.title) return null
  return (
    <span className="mt-0.5 line-clamp-2 font-sub text-small text-ink-soft">
      {move}
    </span>
  )
}

function Due({ task, today }: { task: Task; today: Day }) {
  if (task.done) return <span>Done</span>
  return <span>{task.dueOn ? dueLabel(task.dueOn, today) : "No date yet"}</span>
}

function TaskMenu({ task, store }: { task: Task; store: TaskStore }) {
  return (
    <Menu
      trigger={
        <IconButton label={`More for ${task.title}`}>
          <Icon of={MoreHorizontalIcon} />
        </IconButton>
      }
    >
      <MenuLink icon={ArrowRight01Icon} href={workspace(task)}>
        Open
      </MenuLink>
      <MenuItem icon={Delete02Icon} onClick={() => store.remove(task.id)}>
        Delete
      </MenuItem>
    </Menu>
  )
}
