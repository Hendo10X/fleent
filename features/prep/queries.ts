import "server-only"
import { and, eq } from "drizzle-orm"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { tasks } from "@/db/schema"
import { Prep } from "@/features/prep/model"

export type Page = { prep: Prep | null; draft: string }

export async function findPage(userId: string, taskId: string): Promise<Page> {
  await ensureSchema()
  const [row] = await db
    .select({ prep: tasks.prep, draft: tasks.draft })
    .from(tasks)
    .where(and(eq(tasks.userId, userId), eq(tasks.id, taskId)))
    .limit(1)
  const prep = Prep.safeParse(row?.prep)
  return { prep: prep.success ? prep.data : null, draft: row?.draft ?? "" }
}
