"use client"

import { useEffect, useRef, useState, useTransition } from "react"
import { Copy01Icon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { prepare, saveDraft } from "@/features/prep/actions"
import { MAX_DRAFT, type Prep } from "@/features/prep/model"
import { BlankPageScene } from "@/features/scenes/blank-page-scene"
import { Stage } from "@/features/scenes/stage"
import { Button } from "@/ui/button"
import { Icon } from "@/ui/icon"
import { Tabs } from "@/ui/tabs"

const SAVE_AFTER_MS = 800

/** Where the work happens. It's never blank: Fleent asks, the student writes. */
export function PageEditor({
  taskId,
  prep,
  draft: saved,
}: {
  taskId: string
  prep: Prep | null
  draft: string
}) {
  const [draft, setDraft] = useState(saved)
  const status = useSavedDraft(taskId, draft, saved)

  return (
    <Tabs
      aside={
        draft && (
          <div className="flex items-center gap-3">
            <span role="status" className="text-small text-ink-soft">
              {status}
            </span>
            <Button
              variant="quiet"
              onClick={() =>
                navigator.clipboard.writeText(draft).then(
                  () => toast.success("Copied"),
                  () => toast.error("Couldn't copy that.")
                )
              }
            >
              <Icon of={Copy01Icon} className="size-4" />
              Copy
            </Button>
          </div>
        )
      }
      tabs={[
        {
          name: "Outline",
          content: prep ? <Outline prep={prep} /> : <Prepare taskId={taskId} />,
        },
        {
          name: "Your draft",
          content: (
            <textarea
              aria-label="Your draft"
              placeholder={prep?.opener ?? "One messy sentence. That's all."}
              value={draft}
              maxLength={MAX_DRAFT}
              onChange={(event) => setDraft(event.target.value)}
              className="field-sizing-content min-h-80 w-full resize-none rounded-card bg-surface p-5 font-sub text-lead outline-none placeholder:text-ink-soft"
            />
          ),
        },
      ]}
    />
  )
}

function Outline({ prep }: { prep: Prep }) {
  return (
    <div className="flex flex-col gap-3">
      <p className="rounded-card bg-purple p-5 text-lead text-canvas">
        {prep.opener}
      </p>
      {prep.sections.map(({ heading, questions }) => (
        <section key={heading} className="rounded-card bg-surface p-5">
          <h3 className="text-lead">{heading}</h3>
          {questions.map((question) => (
            <p key={question} className="mt-1 text-ink-soft">
              {question}
            </p>
          ))}
        </section>
      ))}
    </div>
  )
}

function Prepare({ taskId }: { taskId: string }) {
  const [pending, startTransition] = useTransition()
  return (
    <div className="flex flex-col gap-5 rounded-card bg-surface p-4 pb-6">
      <Stage tone="purple" className="h-64">
        <BlankPageScene />
      </Stage>
      <div className="flex flex-wrap items-center justify-between gap-4 px-2">
        <div>
          <h3 className="text-lead">No blank pages</h3>
          <p className="text-ink-soft">
            Fleent sets out the sections and asks. You write.
          </p>
        </div>
        <Button
          pending={pending}
          variant="dark"
          size="lg"
          onClick={() =>
            startTransition(async () => {
              const result = await prepare({ taskId })
              if (result.ok) toast.success("Your outline is ready")
              else toast.error(result.error)
            })
          }
        >
          Set it up for me
        </Button>
      </div>
    </div>
  )
}

/** Saves a moment after typing stops, and on the way out. */
function useSavedDraft(taskId: string, draft: string, initial: string) {
  const [saved, setSaved] = useState(initial)
  const unsaved = useRef<string | null>(null)

  useEffect(() => {
    if (draft === saved) return
    unsaved.current = draft
    const timeout = window.setTimeout(async () => {
      const result = await saveDraft({ taskId, draft }).catch(() => null)
      if (result?.ok) {
        unsaved.current = null
        setSaved(draft)
      } else {
        toast.error(result?.error ?? "You're offline. Not saved yet.", {
          id: "draft",
        })
      }
    }, SAVE_AFTER_MS)
    return () => window.clearTimeout(timeout)
  }, [taskId, draft, saved])

  useEffect(
    () => () => {
      if (unsaved.current !== null) {
        void saveDraft({ taskId, draft: unsaved.current })
      }
    },
    [taskId]
  )

  return draft === saved ? "Saved" : "Saving…"
}
