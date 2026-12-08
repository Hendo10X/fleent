"use server"

import { revalidatePath } from "next/cache"
import { and, eq } from "drizzle-orm"
import { z } from "zod"
import { db } from "@/db"
import { tasks } from "@/db/schema"
import { UserError, userAction } from "@/features/account/user-action"
import { MAX_DRAFT } from "@/features/prep/model"
import { suggestPrep } from "@/features/prep/suggest"
import { findTask } from "@/features/tasks/queries"

const taskId = z.string().min(1).max(64)

export const prepare = userAction(
  z.object({ taskId }),
  async ({ taskId }, user) => {
    const task = await findTask(user.id, taskId)
    if (!task) throw new UserError("That one is gone.")
    const prep = await suggestPrep(task)
    await db
      .update(tasks)
      .set({ prep })
      .where(and(eq(tasks.userId, user.id), eq(tasks.id, taskId)))
    revalidatePath("/dashboard/focus")
  }
)

export const saveDraft = userAction(
  z.object({
    taskId,
    draft: z.string().max(MAX_DRAFT, "That's as long as a draft can get."),
  }),
  async ({ taskId, draft }, user) => {
    await db
      .update(tasks)
      .set({ draft })
      .where(and(eq(tasks.userId, user.id), eq(tasks.id, taskId)))
  }
)
