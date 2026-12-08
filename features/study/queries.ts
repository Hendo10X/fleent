import "server-only"
import { cache } from "react"
import { eq } from "drizzle-orm"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { studySettings } from "@/db/schema"
import { dailyMinutes, type DailyMinutes } from "@/features/study/settings"

/** Null until the student has been through onboarding. */
export const findDailyMinutes = cache(
  async (userId: string): Promise<DailyMinutes | null> => {
    await ensureSchema()
    const [row] = await db
      .select()
      .from(studySettings)
      .where(eq(studySettings.userId, userId))
      .limit(1)
    return row ? dailyMinutes.catch(120).parse(row.dailyMinutes) : null
  }
)
