import "server-only"
import { and, asc, desc, eq, gte, ne, or, type SQL } from "drizzle-orm"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { courses, tasks } from "@/db/schema"
import { KINDS, withSteps, type Kind, type Task } from "@/features/tasks/model"

/** Everything open, plus what was finished in the last four weeks. */
export async function listTasks(userId: string): Promise<Task[]> {
  const since = new Date()
  since.setDate(since.getDate() - 28)
  return toTasks(
    await findRows(
      userId,
      or(ne(tasks.status, "completed"), gte(tasks.completedAt, since))
    )
  )
}

export async function findTask(
  userId: string,
  id: string
): Promise<Task | null> {
  const rows = await findRows(
    userId,
    or(eq(tasks.id, id), eq(tasks.parentId, id))
  )
  return toTasks(rows).find((task) => task.id === id) ?? null
}

async function findRows(userId: string, where: SQL | undefined) {
  await ensureSchema()
  return db
    .select({
      id: tasks.id,
      title: tasks.title,
      kind: tasks.taskType,
      parentId: tasks.parentId,
      dueOn: tasks.dueOn,
      status: tasks.status,
      courseId: courses.id,
      courseName: courses.name,
    })
    .from(tasks)
    .leftJoin(
      courses,
      and(eq(courses.id, tasks.courseId), eq(courses.userId, userId))
    )
    .where(and(eq(tasks.userId, userId), where))
    .orderBy(asc(tasks.sortOrder), desc(tasks.createdAt))
}

type Row = Awaited<ReturnType<typeof findRows>>[number]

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
          kind: toKind(row.kind),
          course:
            row.courseId && row.courseName
              ? { id: row.courseId, name: row.courseName }
              : null,
          dueOn: row.dueOn,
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

/** The column is older than the list of kinds and holds other values too. */
function toKind(value: string | null): Kind {
  return value !== null && value in KINDS ? (value as Kind) : "other"
}
