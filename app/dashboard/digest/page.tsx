import type { Metadata } from "next"
import { requireUser } from "@/features/account/session"
import { DigestScreen } from "@/features/digest/digest-screen"
import { getDigest } from "@/features/digest/queries"

export const metadata: Metadata = { title: "This week" }

export default async function DigestPage() {
  const user = await requireUser()
  return <DigestScreen digest={await getDigest(user.id)} />
}
