"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { generateUploadButton } from "@uploadthing/react"
import { toast } from "sonner"
import { Avatar } from "@/features/account/avatar"
import type { UploadRouter } from "@/features/account/avatar-upload"
import {
  deleteAccount,
  rename,
  setAvatar,
} from "@/features/account/profile-actions"
import type { CurrentUser } from "@/features/account/session"
import { useSignOut } from "@/features/account/use-sign-out"
import { setDailyMinutes } from "@/features/study/actions"
import {
  DAILY_MINUTES,
  minutesLabel,
  type DailyMinutes,
} from "@/features/study/settings"
import type { Result } from "@/lib/result"
import { Button } from "@/ui/button"
import { Field } from "@/ui/field"
import { Choices } from "@/ui/choices"
import { Screen } from "@/ui/screen"
import { Tabs } from "@/ui/tabs"

const AvatarUpload = generateUploadButton<UploadRouter>()

const DELETE_PHRASE = "delete"

export function SettingsScreen({
  user,
  dailyMinutes,
}: {
  user: CurrentUser
  dailyMinutes: DailyMinutes
}) {
  const { signOut, pending: leaving } = useSignOut()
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
      toast.success(done)
      then?.()
    })
  }

  function leave() {
    router.push("/login")
    router.refresh()
  }

  return (
    <Screen narrow title="Settings">
      <Tabs
        tabs={[
          {
            name: "Profile",
            content: (
              <div className="flex flex-col gap-8 pt-2">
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
                          save(
                            () => setAvatar({ url: file.ufsUrl }),
                            "Photo updated"
                          )
                      }}
                      onUploadError={() => {
                        toast.error(
                          "That photo didn't upload. Try one under 2 MB."
                        )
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
                    disabled={
                      pending || name.trim() === user.name || !name.trim()
                    }
                  >
                    Save name
                  </Button>
                </form>
              </div>
            ),
          },
          {
            name: "Studying",
            content: (
              <div className="flex flex-col gap-4 pt-2">
                <div>
                  <h2 className="text-lead">How much in a day?</h2>
                  <p className="text-ink-soft">
                    Fleent never plans more than this.
                  </p>
                </div>
                <Choices
                  label="How much in a day?"
                  value={dailyMinutes}
                  options={DAILY_MINUTES.map((minutes) => ({
                    value: minutes,
                    label: minutesLabel(minutes),
                  }))}
                  onChange={(next) =>
                    save(
                      () => setDailyMinutes({ dailyMinutes: next }),
                      "Your plan is updated"
                    )
                  }
                />
              </div>
            ),
          },
          {
            name: "Account",
            content: (
              <div className="flex flex-col gap-10 pt-2">
                <Button
                  variant="quiet"
                  className="self-start"
                  disabled={leaving}
                  onClick={signOut}
                >
                  Log out
                </Button>
                <form
                  className="flex flex-col items-start gap-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    if (phrase === DELETE_PHRASE)
                      save(() => deleteAccount({}), "Account deleted", leave)
                  }}
                >
                  <div>
                    <h2 className="text-lead">Delete your account</h2>
                    <p className="mt-1 text-ink-soft">
                      Removes your account and everything in it. This can&apos;t
                      be undone.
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
              </div>
            ),
          },
        ]}
      />
    </Screen>
  )
}
