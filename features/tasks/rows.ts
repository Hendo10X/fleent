import "server-only"
import type { tasks } from "@/db/schema"
import type { TaskInput } from "@/features/tasks/input"
import { KINDS } from "@/features/tasks/model"

type NewRow = typeof tasks.$inferInsert

/** A task and the steps its kind starts with, so nothing opens as a blank. */
export function taskRows(
  { id, title, kind, dueOn }: TaskInput,
  owner: { userId: string; courseId: string | null; sourceQuote?: string }
): NewRow[] {
  const { userId, courseId } = owner
  return [
    { ...owner, id, title, dueOn, taskType: kind },
    ...KINDS[kind].steps.map((step, sortOrder) => ({
      id: crypto.randomUUID(),
      userId,
      courseId,
      title: step,
      parentId: id,
      sortOrder,
    })),
  ]
}
