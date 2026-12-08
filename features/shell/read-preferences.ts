import "server-only"
import { cookies } from "next/headers"
import type { Preferences } from "@/features/shell/preferences"

export async function readPreferences(): Promise<Preferences> {
  const jar = await cookies()
  return {
    view: jar.get("fleent-view")?.value === "list" ? "list" : "grid",
    sidebar: jar.get("fleent-sidebar")?.value === "closed" ? "closed" : "open",
  }
}
