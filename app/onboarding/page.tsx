import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { Onboarding } from "@/features/onboarding/onboarding"
import { findDailyMinutes } from "@/features/study/queries"
import { DEFAULT_DAILY_MINUTES } from "@/features/study/settings"

export const metadata: Metadata = { title: "Welcome" }

export default async function OnboardingPage() {
  const user = await requireUser()
  return (
    <Onboarding
      name={user.name}
      dailyMinutes={(await findDailyMinutes(user.id)) ?? DEFAULT_DAILY_MINUTES}
    />
  )
}
