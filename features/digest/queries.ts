import "server-only"
import { and, count, desc, eq, gte, isNull } from "drizzle-orm"
import { db } from "@/db"
import { ensureTaskColumns } from "@/db/ensure-task-columns"
import { tasks } from "@/db/schema"

export type Digest = {
  finished: { id: string; title: string }[]
  open: number
}

/** The last seven days. Steps count toward their task, not on their own. */
export async function getDigest(userId: string): Promise<Digest> {
  await ensureTaskColumns()
  const since = new Date()
  since.setDate(since.getDate() - 7)
  const mine = and(eq(tasks.userId, userId), isNull(tasks.parentId))

  const [finished, [open]] = await Promise.all([
    db
      .select({ id: tasks.id, title: tasks.title })
      .from(tasks)
      .where(
        and(mine, eq(tasks.status, "completed"), gte(tasks.completedAt, since))
      )
      .orderBy(desc(tasks.completedAt)),
    db
      .select({ total: count() })
      .from(tasks)
      .where(and(mine, eq(tasks.status, "active"))),
  ])
  return { finished, open: open.total }
}
