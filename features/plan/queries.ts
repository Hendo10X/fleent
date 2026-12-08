import "server-only"
import { cache } from "react"
import { listCourses } from "@/features/courses/queries"
import { schedule } from "@/features/plan/schedule"
import { findDailyMinutes } from "@/features/study/queries"
import { DEFAULT_DAILY_MINUTES } from "@/features/study/settings"
import { listTasks } from "@/features/tasks/queries"
import { getToday } from "@/lib/today"

/** A student's whole semester as of today, read once per request. */
export const getSemester = cache(async (userId: string) => {
  const [courses, tasks, dailyMinutes, today] = await Promise.all([
    listCourses(userId),
    listTasks(userId),
    findDailyMinutes(userId),
    getToday(),
  ])
  const minutes = dailyMinutes ?? DEFAULT_DAILY_MINUTES
  const sessions = schedule(tasks, today, minutes)
  return {
    courses,
    tasks,
    sessions,
    today,
    dailyMinutes: minutes,
    isNew: dailyMinutes === null,
  }
})
