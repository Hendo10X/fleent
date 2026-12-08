import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { FocusScreen } from "@/features/focus/focus-screen"
import { findPage } from "@/features/prep/queries"
import { findTask } from "@/features/tasks/queries"

export const metadata: Metadata = { title: "Focus" }

export default async function FocusPage({
  searchParams,
}: {
  searchParams: Promise<{ task?: string | string[]; start?: string | string[] }>
}) {
  const user = await requireUser()
  const { task: id, start } = await searchParams
  const task = typeof id === "string" ? await findTask(user.id, id) : null
  const page = task && (await findPage(user.id, task.id))
  return (
    <FocusScreen
      key={task?.id}
      work={task && page && { task, page }}
      startNow={task !== null && start === "1"}
    />
  )
}
