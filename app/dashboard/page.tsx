import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { listTasks } from "@/features/tasks/queries"
import { TodayScreen } from "@/features/tasks/today-screen"

export const metadata: Metadata = { title: "Today" }

export default async function TodayPage() {
  const user = await requireUser()
  return <TodayScreen name={user.name} tasks={await listTasks(user.id)} />
}
