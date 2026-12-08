import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { SettingsScreen } from "@/features/account/settings-screen"
import { getSemester } from "@/features/plan/queries"

export const metadata: Metadata = { title: "Settings" }

export default async function SettingsPage() {
  const user = await requireUser()
  const { dailyMinutes } = await getSemester(user.id)
  return <SettingsScreen user={user} dailyMinutes={dailyMinutes} />
}
