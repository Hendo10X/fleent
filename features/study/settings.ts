import { z } from "zod"

/** How long a student is up for in a day. Never more than this is planned. */
export const DAILY_MINUTES = [30, 60, 120, 180] as const
export type DailyMinutes = (typeof DAILY_MINUTES)[number]
export const DEFAULT_DAILY_MINUTES: DailyMinutes = 120

export const dailyMinutes = z.literal(DAILY_MINUTES)

export function minutesLabel(minutes: DailyMinutes): string {
  if (minutes < 60) return `${minutes} minutes`
  return minutes === 60 ? "1 hour" : `${minutes / 60} hours`
}
