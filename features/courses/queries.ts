import "server-only"
import { cache } from "react"
import { asc, eq } from "drizzle-orm"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { courses } from "@/db/schema"
import type { Course } from "@/features/courses/model"

export const listCourses = cache(async (userId: string): Promise<Course[]> => {
  await ensureSchema()
  return db
    .select({ id: courses.id, name: courses.name })
    .from(courses)
    .where(eq(courses.userId, userId))
    .orderBy(asc(courses.createdAt))
})
