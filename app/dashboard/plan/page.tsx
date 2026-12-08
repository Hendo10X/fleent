import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { PlanScreen } from "@/features/plan/plan-screen"
import { getSemester } from "@/features/plan/queries"

export const metadata: Metadata = { title: "Plan" }

export default async function PlanPage() {
  const user = await requireUser()
  const { sessions, today } = await getSemester(user.id)
  return <PlanScreen sessions={sessions} today={today} />
}
