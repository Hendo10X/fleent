import { redirect } from "next/navigation"
import { requireUser } from "@/features/account/session"
import { noticesFor } from "@/features/notices/notices"
import { getSemester } from "@/features/plan/queries"
import { AppShell } from "@/features/shell/app-shell"
import { readPreferences } from "@/features/shell/read-preferences"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireUser()
  const [semester, { sidebar }] = await Promise.all([
    getSemester(user.id),
    readPreferences(),
  ])
  const { courses, tasks, sessions, today } = semester
  // People who were here before onboarding existed already have work in.
  if (semester.isNew && tasks.length === 0) redirect("/onboarding")

  return (
    <AppShell
      user={user}
      courses={courses}
      tasks={tasks}
      notices={noticesFor(tasks, sessions, today)}
      sidebar={sidebar}
    >
      {children}
    </AppShell>
  )
}
