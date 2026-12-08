import "server-only"
import { and, asc, desc, eq, gte, ne, or } from "drizzle-orm"
import { db } from "@/db"
import { ensureTaskColumns } from "@/db/ensure-task-columns"
import { tasks } from "@/db/schema"
import { withSteps, type Task } from "@/features/tasks/model"

type Row = typeof tasks.$inferSelect

/** Everything open, plus what was finished in the last four weeks. */
export async function listTasks(userId: string): Promise<Task[]> {
  await ensureTaskColumns()
  const since = new Date()
  since.setDate(since.getDate() - 28)

  const rows = await db
    .select()
    .from(tasks)
    .where(
      and(
        eq(tasks.userId, userId),
        or(ne(tasks.status, "completed"), gte(tasks.completedAt, since))
      )
    )
    .orderBy(asc(tasks.sortOrder), desc(tasks.createdAt))
  return toTasks(rows)
}

export async function findTask(
  userId: string,
  id: string
): Promise<Task | null> {
  await ensureTaskColumns()
  const rows = await db
    .select()
    .from(tasks)
    .where(
      and(
        eq(tasks.userId, userId),
        or(eq(tasks.id, id), eq(tasks.parentId, id))
      )
    )
    .orderBy(asc(tasks.sortOrder), desc(tasks.createdAt))
  return toTasks(rows).find((task) => task.id === id) ?? null
}

function toTasks(rows: Row[]): Task[] {
  const rootIds = new Set(rows.filter((r) => !r.parentId).map((r) => r.id))
  // A step whose parent is missing stands alone rather than disappearing.
  const isStep = (row: Row) =>
    row.parentId !== null && rootIds.has(row.parentId)

  return rows
    .filter((row) => !isStep(row))
    .map((row) =>
      withSteps(
        {
          id: row.id,
          title: row.title,
          firstAction: row.firstAction,
          done: row.status === "completed",
          steps: [],
        },
        rows
          .filter((step) => step.parentId === row.id)
          .map((step) => ({
            id: step.id,
            title: step.title,
            done: step.status === "completed",
          }))
      )
    )
}
