import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { FocusScreen } from "@/features/focus/focus-screen"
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
  return (
    <FocusScreen
      key={task?.id}
      task={task}
      startNow={task !== null && start === "1"}
    />
  )
}
