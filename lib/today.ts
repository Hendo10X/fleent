import "server-only"
import { headers } from "next/headers"
import type { Day } from "@/lib/day"

/** Today where the student is, so the server never shows them tomorrow. */
export async function getToday(): Promise<Day> {
  const timeZone = (await headers()).get("x-vercel-ip-timezone") ?? "UTC"
  return new Intl.DateTimeFormat("en-CA", { timeZone }).format(new Date())
}
