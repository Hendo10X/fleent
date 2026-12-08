"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { generateUploadButton } from "@uploadthing/react"
import { toast } from "sonner"
import { authClient } from "@/features/account/auth-client"
import { Avatar } from "@/features/account/avatar"
import type { UploadRouter } from "@/features/account/avatar-upload"
import {
  deleteAccount,
  rename,
  setAvatar,
} from "@/features/account/profile-actions"
import type { CurrentUser } from "@/features/account/session"
import type { Result } from "@/lib/result"
import { Button } from "@/ui/button"
import { Field } from "@/ui/field"
import { Screen } from "@/ui/screen"

const AvatarUpload = generateUploadButton<UploadRouter>()

const DELETE_PHRASE = "delete"

export function SettingsScreen({ user }: { user: CurrentUser }) {
  const router = useRouter()
  const [name, setName] = useState(user.name)
  const [phrase, setPhrase] = useState("")
  const [pending, startTransition] = useTransition()

  function save(run: () => Promise<Result>, done: string, then?: () => void) {
    startTransition(async () => {
      const result = await run()
      if (!result.ok) {
        toast.error(result.error)
        return
      }
      toast(done)
      then?.()
    })
  }

  function leave() {
    router.push("/login")
    router.refresh()
  }

  return (
    <Screen title="Settings">
      <section className="flex flex-wrap items-center gap-4">
        <Avatar user={user} size={56} />
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-lead">{user.name}</h2>
          <p className="truncate text-ink-soft">{user.email}</p>
        </div>
        <div className="flex gap-2">
          <AvatarUpload
            endpoint="avatar"
            className="[&_input]:sr-only"
            appearance={{
              button:
                "press flex h-9 cursor-pointer items-center rounded-control bg-surface px-3 text-small font-medium text-ink hover:bg-surface-hover pointer-coarse:h-11",
              allowedContent: "hidden",
            }}
            content={{ button: "Change photo" }}
            onClientUploadComplete={([file]) => {
              if (file)
                save(() => setAvatar({ url: file.ufsUrl }), "Photo updated")
            }}
            onUploadError={() => {
              toast.error("That photo didn't upload. Try one under 2 MB.")
            }}
          />
          {user.image && (
            <Button
              variant="quiet"
              disabled={pending}
              onClick={() =>
                save(() => setAvatar({ url: null }), "Photo removed")
              }
            >
              Remove
            </Button>
          )}
        </div>
      </section>

      <form
        className="flex flex-col items-start gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          save(() => rename({ name }), "Name updated")
        }}
      >
        <div className="w-full">
          <Field
            label="Name"
            value={name}
            maxLength={120}
            autoComplete="name"
            onChange={(event) => setName(event.target.value)}
          />
        </div>
        <Button
          type="submit"
          disabled={pending || name.trim() === user.name || !name.trim()}
        >
          Save name
        </Button>
      </form>

      <Button
        variant="quiet"
        className="self-start"
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            const { error } = await authClient.signOut()
            if (error) toast.error("Couldn't log you out. Try again.")
            else leave()
          })
        }
      >
        Log out
      </Button>

      <form
        className="mt-8 flex flex-col items-start gap-4"
        onSubmit={(event) => {
          event.preventDefault()
          if (phrase === DELETE_PHRASE)
            save(() => deleteAccount({}), "Account deleted", leave)
        }}
      >
        <div>
          <h2 className="text-lead">Delete your account</h2>
          <p className="mt-1 text-ink-soft">
            Removes your account and everything in it. This can&apos;t be
            undone.
          </p>
        </div>
        <div className="w-full">
          <Field
            label={`Type ${DELETE_PHRASE} to confirm`}
            value={phrase}
            autoComplete="off"
            onChange={(event) => setPhrase(event.target.value)}
          />
        </div>
        <Button
          type="submit"
          variant="danger"
          disabled={pending || phrase !== DELETE_PHRASE}
        >
          Delete account
        </Button>
      </form>
    </Screen>
  )
}
