import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { requireUser } from "@/features/account/session"
import { CourseScreen } from "@/features/courses/course-screen"
import { getSemester } from "@/features/plan/queries"
import { readPreferences } from "@/features/shell/read-preferences"

export const metadata: Metadata = { title: "Course" }

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const user = await requireUser()
  const { id } = await params
  const { courses, tasks, today } = await getSemester(user.id)
  const course = courses.find((other) => other.id === id) ?? notFound()
  const { view } = await readPreferences()
  return (
    <CourseScreen
      key={id}
      course={course}
      tasks={tasks}
      today={today}
      view={view}
    />
  )
}
