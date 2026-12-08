"use server"

import { revalidatePath } from "next/cache"
import { and, eq, or } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { courses, tasks } from "@/db/schema"
import { UserError, userAction } from "@/features/account/user-action"
import { suggestSteps } from "@/features/tasks/breakdown"
import { taskInput, title } from "@/features/tasks/input"
import { MAX_STEPS } from "@/features/tasks/model"
import { taskRows } from "@/features/tasks/rows"

const id = z.string().min(1).max(64)
const statusOf = (done: boolean) =>
  done
    ? { status: "completed" as const, completedAt: new Date() }
    : { status: "active" as const, completedAt: null }

const refresh = () => revalidatePath("/dashboard", "layout")

export const addTask = userAction(
  taskInput.extend({ courseId: id.nullable() }),
  async ({ courseId, ...task }, user) => {
    await ensureSchema()
    if (courseId !== null) {
      const [course] = await db
        .select({ id: courses.id })
        .from(courses)
        .where(and(eq(courses.userId, user.id), eq(courses.id, courseId)))
        .limit(1)
      if (!course) throw new UserError("That course is gone.")
    }
    await db.insert(tasks).values(taskRows(task, { userId: user.id, courseId }))
    refresh()
  }
)

export const removeTask = userAction(
  z.object({ taskId: id }),
  async ({ taskId }, user) => {
    await ensureSchema()
    await db
      .delete(tasks)
      .where(
        and(
          eq(tasks.userId, user.id),
          or(eq(tasks.id, taskId), eq(tasks.parentId, taskId))
        )
      )
    refresh()
  }
)

/** Sets a task and all of its steps. */
export const setTaskDone = userAction(
  z.object({ taskId: id, done: z.boolean() }),
  async ({ taskId, done }, user) => {
    await ensureSchema()
    await db
      .update(tasks)
      .set(statusOf(done))
      .where(
        and(
          eq(tasks.userId, user.id),
          or(eq(tasks.id, taskId), eq(tasks.parentId, taskId))
        )
      )
    refresh()
  }
)

/** Sets one step, then keeps its task in line with the rest of the steps. */
export const setStepDone = userAction(
  z.object({ taskId: id, stepId: id, done: z.boolean() }),
  async ({ taskId, stepId, done }, user) => {
    await ensureSchema()
    const mine = eq(tasks.userId, user.id)

    await db
      .update(tasks)
      .set(statusOf(done))
      .where(and(mine, eq(tasks.id, stepId), eq(tasks.parentId, taskId)))

    const steps = await db
      .select({ status: tasks.status })
      .from(tasks)
      .where(and(mine, eq(tasks.parentId, taskId)))
    if (steps.length === 0) throw new UserError("That step is gone.")

    await db
      .update(tasks)
      .set(statusOf(steps.every((step) => step.status === "completed")))
      .where(and(mine, eq(tasks.id, taskId)))
    refresh()
  }
)

export const addSteps = userAction(
  z.object({
    taskId: id,
    steps: z
      .array(z.object({ id: z.uuid(), title }))
      .min(1, "Keep at least one step.")
      .max(MAX_STEPS),
  }),
  async ({ taskId, steps }, user) => {
    await ensureSchema()
    const [task] = await db
      .select({ courseId: tasks.courseId })
      .from(tasks)
      .where(and(eq(tasks.userId, user.id), eq(tasks.id, taskId)))
      .limit(1)
    if (!task) throw new UserError("That task is gone.")

    await db.insert(tasks).values(
      steps.map((step, index) => ({
        ...step,
        userId: user.id,
        parentId: taskId,
        courseId: task.courseId,
        sortOrder: index,
      }))
    )
    refresh()
  }
)

export const breakDown = userAction(z.object({ title }), ({ title }) =>
  suggestSteps(title)
)
