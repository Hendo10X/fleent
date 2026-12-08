"use client"

import { useTransition } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { authClient } from "@/features/account/auth-client"

export function useSignOut() {
  const router = useRouter()
  const [pending, startTransition] = useTransition()

  function signOut() {
    startTransition(async () => {
      const { error } = await authClient.signOut()
      if (error) {
        toast.error("Couldn't log you out. Try again.")
        return
      }
      router.push("/login")
      router.refresh()
    })
  }
  return { signOut, pending }
}
