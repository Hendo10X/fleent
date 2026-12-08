import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { CoursesScreen } from "@/features/courses/courses-screen"
import { getSemester } from "@/features/plan/queries"
import { readPreferences } from "@/features/shell/read-preferences"

export const metadata: Metadata = { title: "Courses" }

export default async function CoursesPage({
  searchParams,
}: {
  searchParams: Promise<{ add?: string | string[] }>
}) {
  const user = await requireUser()
  const { courses, tasks, today } = await getSemester(user.id)
  const { view } = await readPreferences()
  const adding = (await searchParams).add === "1"
  return (
    <CoursesScreen
      key={String(adding)}
      courses={courses}
      tasks={tasks}
      today={today}
      view={view}
      adding={adding}
    />
  )
}
