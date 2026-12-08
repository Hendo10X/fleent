"use client"

import { useState, useTransition } from "react"
import { Delete02Icon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { addCourse } from "@/features/courses/actions"
import type { FoundCourse, FoundDeadline } from "@/features/syllabus/model"
import { Button, IconButton } from "@/ui/button"
import { Field, Input } from "@/ui/field"
import { Icon } from "@/ui/icon"

/** Nothing Fleent read counts until the student has looked at it. */
export function ReviewCourse({
  found,
  onSaved,
  onBack,
}: {
  found: FoundCourse
  onSaved: () => void
  onBack: () => void
}) {
  const [name, setName] = useState(found.name)
  const [deadlines, setDeadlines] = useState(found.deadlines)
  const [pending, startTransition] = useTransition()
  const unsure = deadlines.filter(({ sure }) => !sure).length

  function edit(id: string, patch: Partial<FoundDeadline>) {
    setDeadlines(
      deadlines.map((other) =>
        other.id === id ? { ...other, ...patch } : other
      )
    )
  }

  return (
    <form
      className="flex flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault()
        startTransition(async () => {
          const result = await addCourse({
            id: crypto.randomUUID(),
            name,
            deadlines: deadlines.map(({ id, title, kind, dueOn, quote }) => ({
              id,
              title,
              kind,
              dueOn,
              sourceQuote: quote,
            })),
          })
          if (!result.ok) {
            toast.error(result.error)
            return
          }
          toast.success(`${name.trim()} is in your plan`)
          onSaved()
        })
      }}
    >
      <Field
        autoFocus
        label="Course"
        placeholder="Biology 101"
        maxLength={120}
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      {deadlines.length > 0 && (
        <div>
          <h3 className="text-lead">
            {deadlines.length === 1
              ? "One deadline found"
              : `${deadlines.length} deadlines found`}
          </h3>
          {unsure > 0 && (
            <p className="text-ink-soft">
              Fleent wasn&apos;t sure about the yellow{" "}
              {unsure === 1 ? "one" : "ones"}.
            </p>
          )}
          <ul className="mt-3 flex max-h-[40svh] flex-col gap-2 overflow-y-auto">
            {deadlines.map(({ id, title, dueOn, quote, sure }) => (
              <li key={id} className="rounded-card bg-surface p-3">
                <div className="flex items-center gap-2 max-sm:flex-wrap">
                  {!sure && (
                    <span
                      role="img"
                      aria-label="Check this date"
                      className="size-3 shrink-0 rounded-full bg-yellow"
                    />
                  )}
                  <Input
                    aria-label="Name"
                    value={title}
                    maxLength={200}
                    className="min-w-0 flex-1 bg-canvas! max-sm:basis-3/4"
                    onChange={(event) =>
                      edit(id, { title: event.target.value })
                    }
                  />
                  <div className="shrink-0 max-sm:flex-1 sm:w-40">
                    <Input
                      aria-label={`${title} due date`}
                      type="date"
                      value={dueOn ?? ""}
                      className="bg-canvas!"
                      onChange={(event) =>
                        edit(id, {
                          dueOn: event.target.value || null,
                          sure: event.target.value !== "",
                        })
                      }
                    />
                  </div>
                  <IconButton
                    label={`Remove ${title}`}
                    onClick={() =>
                      setDeadlines(deadlines.filter((o) => o.id !== id))
                    }
                  >
                    <Icon of={Delete02Icon} />
                  </IconButton>
                </div>
                {quote && (
                  <p className="mt-2 line-clamp-2 px-1 text-small text-ink-soft">
                    “{quote}”
                  </p>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="flex gap-2">
        <Button
          type="submit"
          size="lg"
          pending={pending}
          disabled={!name.trim()}
        >
          {deadlines.length > 0 ? "These are right" : "Add course"}
        </Button>
        <Button size="lg" variant="quiet" onClick={onBack}>
          Back
        </Button>
      </div>
    </form>
  )
}
