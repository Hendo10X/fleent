"use server"

import { revalidatePath } from "next/cache"
import { and, eq } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { courses, tasks } from "@/db/schema"
import { userAction } from "@/features/account/user-action"
import { taskInput } from "@/features/tasks/input"
import { taskRows } from "@/features/tasks/rows"

const refresh = () => revalidatePath("/dashboard", "layout")

/** A course arrives whole: its name and every deadline the student kept. */
export const addCourse = userAction(
  z.object({
    id: z.uuid(),
    name: z
      .string()
      .trim()
      .min(1, "Name the course first.")
      .max(120, "Keep the name under 120 characters."),
    deadlines: z
      .array(taskInput.extend({ sourceQuote: z.string().max(400) }))
      .max(60, "That's more than 60 deadlines. Delete a few."),
  }),
  async ({ id, name, deadlines }, user) => {
    await ensureSchema()
    const course = db.insert(courses).values({ id, name, userId: user.id })
    const rows = deadlines.flatMap(({ sourceQuote, ...task }) =>
      taskRows(task, { userId: user.id, courseId: id, sourceQuote })
    )
    if (rows.length > 0) {
      await db.batch([course, db.insert(tasks).values(rows)])
    } else {
      await course
    }
    refresh()
  }
)

export const removeCourse = userAction(
  z.object({ courseId: z.string().min(1).max(64) }),
  async ({ courseId }, user) => {
    await ensureSchema()
    await db.batch([
      db
        .delete(tasks)
        .where(and(eq(tasks.userId, user.id), eq(tasks.courseId, courseId))),
      db
        .delete(courses)
        .where(and(eq(courses.userId, user.id), eq(courses.id, courseId))),
    ])
    refresh()
  }
)
