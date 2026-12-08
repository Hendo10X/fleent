"use client"

import { useEffect, useRef, useState } from "react"
import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { breakDown } from "@/features/tasks/actions"
import { newStep, type Step } from "@/features/tasks/model"
import { Button, IconButton } from "@/ui/button"
import { Input } from "@/ui/field"
import { Icon } from "@/ui/icon"

type State =
  | { kind: "loading" }
  | { kind: "failed"; error: string }
  | { kind: "ready"; steps: Step[] }

/** Suggests steps for a task. Nothing is saved until the student says so. */
export function BreakdownPanel({
  title,
  onUse,
  onCancel,
}: {
  title: string
  onUse: (steps: string[]) => void
  onCancel: () => void
}) {
  const [state, setState] = useState<State>({ kind: "loading" })
  const asked = useRef(false)

  async function load() {
    const result = await breakDown({ title }).catch(() => ({
      ok: false as const,
      error: "Couldn't reach Fleent. Try again.",
    }))
    setState(
      result.ok
        ? { kind: "ready", steps: result.data.map(newStep) }
        : { kind: "failed", error: result.error }
    )
  }

  useEffect(() => {
    if (asked.current) return
    asked.current = true
    void load()
    // Asks once, for the title it was opened with.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (state.kind === "loading") {
    return <p className="py-2 text-ink-soft">Finding a way in…</p>
  }

  if (state.kind === "failed") {
    return (
      <div className="flex flex-wrap items-center gap-3 py-2">
        <p className="flex-1">{state.error}</p>
        <Button
          variant="dark"
          onClick={() => {
            setState({ kind: "loading" })
            void load()
          }}
        >
          Try again
        </Button>
      </div>
    )
  }

  const setSteps = (steps: Step[]) => setState({ kind: "ready", steps })
  const titles = state.steps.map((step) => step.title.trim()).filter(Boolean)

  return (
    <div className="flex flex-col gap-2 py-2">
      {state.steps.map((step) => (
        <div key={step.id} className="flex items-center gap-1">
          <Input
            aria-label="Step"
            value={step.title}
            className="bg-surface-hover"
            onChange={(event) =>
              setSteps(
                state.steps.map((other) =>
                  other.id === step.id
                    ? { ...other, title: event.target.value }
                    : other
                )
              )
            }
          />
          <IconButton
            label={`Remove step ${step.title}`}
            onClick={() =>
              setSteps(state.steps.filter((other) => other.id !== step.id))
            }
          >
            <Icon of={Cancel01Icon} />
          </IconButton>
        </div>
      ))}
      <div className="mt-2 flex gap-2">
        <Button
          variant="dark"
          disabled={titles.length === 0}
          onClick={() => onUse(titles)}
        >
          Use these steps
        </Button>
        <Button variant="quiet" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </div>
  )
}
