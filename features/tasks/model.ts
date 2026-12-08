import type { Day } from "@/lib/day"
import type { Course } from "@/features/courses/model"

export type Step = { id: string; title: string; done: boolean }

export const KINDS = {
  essay: {
    label: "Essay",
    effort: 3,
    steps: [
      "Read the brief and mark what it asks for",
      "Write one messy sentence per section",
      "Fill in the easiest section",
      "Fill in the rest",
      "Read it aloud and hand it in",
    ],
  },
  exam: {
    label: "Exam",
    effort: 3,
    steps: [
      "List the topics it covers",
      "Try five questions without notes",
      "Go over your two shakiest topics",
      "Do one past paper",
    ],
  },
  problems: {
    label: "Problem set",
    effort: 2,
    steps: [
      "Read every question once",
      "Do the easiest one",
      "Do the next two",
      "Finish and check your answers",
    ],
  },
  lab: {
    label: "Lab report",
    effort: 2,
    steps: [
      "Gather your notes and results",
      "Write up what you did",
      "Make the tables and graphs",
      "Write what it means and hand it in",
    ],
  },
  presentation: {
    label: "Presentation",
    effort: 2,
    steps: [
      "Write the one thing people should remember",
      "Sketch five slides on paper",
      "Make the slides",
      "Say it out loud once",
    ],
  },
  reading: {
    label: "Reading",
    effort: 1,
    steps: [
      "Skim the headings",
      "Read the first half",
      "Read the rest and note three points",
    ],
  },
  other: { label: "Something else", effort: 2, steps: [] },
} as const satisfies Record<
  string,
  { label: string; effort: number; steps: readonly string[] }
>

export type Kind = keyof typeof KINDS
export const KIND_NAMES = Object.keys(KINDS) as [Kind, ...Kind[]]

export type Task = {
  id: string
  title: string
  kind: Kind
  course: Course | null
  dueOn: Day | null
  done: boolean
  steps: Step[]
}

export type TaskDraft = Pick<Task, "title" | "kind" | "course" | "dueOn">

export const MAX_STEPS = 5

export type TaskChange =
  | { type: "add"; task: Task }
  | { type: "remove"; taskId: string }
  | { type: "set-task"; taskId: string; done: boolean }
  | { type: "set-step"; taskId: string; stepId: string; done: boolean }
  | { type: "add-steps"; taskId: string; steps: Step[] }

export function newTask(draft: TaskDraft): Task {
  return { ...draft, id: crypto.randomUUID(), done: false, steps: [] }
}

export function newStep(title: string): Step {
  return { id: crypto.randomUUID(), title, done: false }
}

/** The smallest thing to do next: an unfinished step, or the task itself. */
export function nextMove(task: Task): string {
  return task.steps.find((step) => !step.done)?.title ?? task.title
}

/** Soonest first. Anything without a date comes last. */
export function byDueDate(a: Task, b: Task): number {
  return (a.dueOn ?? "9999").localeCompare(b.dueOn ?? "9999")
}

export function applyChange(tasks: Task[], change: TaskChange): Task[] {
  switch (change.type) {
    case "add":
      return [change.task, ...tasks]
    case "remove":
      return tasks.filter((task) => task.id !== change.taskId)
    case "set-task":
      return edit(tasks, change.taskId, (task) => ({
        ...task,
        done: change.done,
        steps: task.steps.map((step) => ({ ...step, done: change.done })),
      }))
    case "set-step":
      return edit(tasks, change.taskId, (task) =>
        withSteps(
          task,
          task.steps.map((step) =>
            step.id === change.stepId ? { ...step, done: change.done } : step
          )
        )
      )
    case "add-steps":
      return edit(tasks, change.taskId, (task) =>
        withSteps(task, [...task.steps, ...change.steps])
      )
  }
}

function edit(tasks: Task[], id: string, change: (task: Task) => Task) {
  return tasks.map((task) => (task.id === id ? change(task) : task))
}

/** A task with steps is done exactly when all of them are. */
export function withSteps(task: Task, steps: Step[]): Task {
  return {
    ...task,
    steps,
    done: steps.length > 0 ? steps.every((step) => step.done) : task.done,
  }
}
