import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { IntegrationsScreen } from "@/features/calendar/integrations-screen"
import { getSemester } from "@/features/plan/queries"

export const metadata: Metadata = { title: "Integrations" }

export default async function IntegrationsPage() {
  const user = await requireUser()
  const { tasks } = await getSemester(user.id)
  const deadlines = tasks.filter((task) => !task.done && task.dueOn).length
  return <IntegrationsScreen deadlines={deadlines} />
}
