import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { NotesScreen } from "@/features/notes/notes-screen"

export const metadata: Metadata = { title: "Notes" }

export default async function NotesPage() {
  const user = await requireUser()
  return <NotesScreen storageKey={`fleent:dashboard:notes:${user.id}`} />
}
