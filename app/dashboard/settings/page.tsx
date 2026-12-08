import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { SettingsScreen } from "@/features/account/settings-screen"

export const metadata: Metadata = { title: "Settings" }

export default async function SettingsPage() {
  return <SettingsScreen user={await requireUser()} />
}
