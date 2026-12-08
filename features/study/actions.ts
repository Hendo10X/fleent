"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"
import { db } from "@/db"
import { ensureSchema } from "@/db/ensure-schema"
import { studySettings } from "@/db/schema"
import { userAction } from "@/features/account/user-action"
import { dailyMinutes } from "@/features/study/settings"

export const setDailyMinutes = userAction(
  z.object({ dailyMinutes }),
  async ({ dailyMinutes }, user) => {
    await ensureSchema()
    await db
      .insert(studySettings)
      .values({ userId: user.id, dailyMinutes })
      .onConflictDoUpdate({
        target: studySettings.userId,
        set: { dailyMinutes },
      })
    revalidatePath("/dashboard", "layout")
  }
)
