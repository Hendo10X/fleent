"use client"

import { useState, useTransition } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { addTask } from "@/features/tasks/actions"
import { Button } from "@/ui/button"
import { Input } from "@/ui/field"

/** Onboarding is one question, so the first screen already has work on it. */
export function FirstTask({ name }: { name: string }) {
  const router = useRouter()
  const [title, setTitle] = useState("")
  const [pending, startTransition] = useTransition()

  return (
    <form
      className="mx-auto flex min-h-svh w-full max-w-xl flex-col justify-center gap-6 px-4 py-16"
      onSubmit={(event) => {
        event.preventDefault()
        startTransition(async () => {
          const result = await addTask({ id: crypto.randomUUID(), title })
          if (result.ok) router.push("/dashboard")
          else toast.error(result.error)
        })
      }}
    >
      <div>
        <p className="text-ink-soft">Hi {name}</p>
        <h1 className="mt-1 text-section">What&apos;s due first?</h1>
      </div>
      <Input
        autoFocus
        aria-label="What's due first?"
        placeholder="Lab report for Friday"
        maxLength={200}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <div className="flex items-center gap-4">
        <Button
          type="submit"
          size="lg"
          pending={pending}
          disabled={!title.trim()}
        >
          Continue
        </Button>
        <Link href="/dashboard" className="font-medium">
          Skip
        </Link>
      </div>
    </form>
  )
}
