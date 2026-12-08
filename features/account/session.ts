import "server-only"
import { cache } from "react"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { auth } from "@/features/account/auth"

export type CurrentUser = {
  id: string
  name: string
  email: string
  image: string | null
}

export const getUser = cache(async (): Promise<CurrentUser | null> => {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) return null
  const { id, name, email, image } = session.user
  return { id, name, email, image: image ?? null }
})

export async function requireUser(): Promise<CurrentUser> {
  return (await getUser()) ?? redirect("/login")
}

export async function redirectIfSignedIn() {
  if (await getUser()) redirect("/dashboard")
}
