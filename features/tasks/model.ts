export type Step = { id: string; title: string; done: boolean }

export type Task = {
  id: string
  title: string
  firstAction: string | null
  done: boolean
  steps: Step[]
}

export const MAX_STEPS = 5

export type TaskChange =
  | { type: "add"; task: Task }
  | { type: "remove"; taskId: string }
  | { type: "set-task"; taskId: string; done: boolean }
  | { type: "set-step"; taskId: string; stepId: string; done: boolean }
  | { type: "add-steps"; taskId: string; steps: Step[] }

export function newTask(title: string): Task {
  return {
    id: crypto.randomUUID(),
    title,
    firstAction: null,
    done: false,
    steps: [],
  }
}

export function newStep(title: string): Step {
  return { id: crypto.randomUUID(), title, done: false }
}

/** The smallest thing to do next: an unfinished step, or the task itself. */
export function nextMove(task: Task): string {
  return (
    task.steps.find((step) => !step.done)?.title ??
    task.firstAction ??
    task.title
  )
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
