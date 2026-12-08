import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { getSemester } from "@/features/plan/queries"
import { readPreferences } from "@/features/shell/read-preferences"
import { TodayScreen } from "@/features/today/today-screen"

export const metadata: Metadata = { title: "Today" }

export default async function TodayPage() {
  const user = await requireUser()
  const { tasks, courses, dailyMinutes, today } = await getSemester(user.id)
  const { view } = await readPreferences()
  return (
    <TodayScreen
      name={user.name}
      tasks={tasks}
      courses={courses}
      dailyMinutes={dailyMinutes}
      today={today}
      view={view}
    />
  )
}
