"use client"

import { useRef, useState } from "react"
import { FileUploadIcon } from "@hugeicons/core-free-icons"
import { clsx } from "clsx"
import { toast } from "sonner"
import { readSyllabus } from "@/features/syllabus/actions"
import {
  FILE_TYPES,
  MAX_FILE_BYTES,
  type FoundCourse,
} from "@/features/syllabus/model"
import { ReviewCourse } from "@/features/syllabus/review-course"
import { Button } from "@/ui/button"
import { Textarea } from "@/ui/field"
import { Icon } from "@/ui/icon"
import { Spinner } from "@/ui/spinner"

type State =
  | { kind: "dropping" }
  | { kind: "pasting"; text: string }
  | { kind: "reading" }
  | { kind: "reviewing"; course: FoundCourse }

/** A syllabus in, a course out, with the student checking it in between. */
export function SyllabusImport({ onSaved }: { onSaved: () => void }) {
  const [state, setState] = useState<State>({ kind: "dropping" })

  async function read(source: File | string, before: State) {
    if (source instanceof File && source.size > MAX_FILE_BYTES) {
      toast.error("Use a file under 4 MB.")
      return
    }
    setState({ kind: "reading" })
    const result = await readSyllabus({ source }).catch(() => ({
      ok: false as const,
      error: "Couldn't reach Fleent. Try again.",
    }))
    if (result.ok) {
      setState({ kind: "reviewing", course: result.data })
    } else {
      toast.error(result.error)
      setState(before)
    }
  }

  switch (state.kind) {
    case "dropping":
      return (
        <div className="flex flex-col gap-3">
          <DropZone onFile={(file) => read(file, state)} />
          <div className="flex flex-wrap gap-2">
            <Button
              variant="quiet"
              onClick={() => setState({ kind: "pasting", text: "" })}
            >
              Paste the text
            </Button>
            <Button
              variant="quiet"
              onClick={() =>
                setState({
                  kind: "reviewing",
                  course: { name: "", deadlines: [] },
                })
              }
            >
              I don&apos;t have one
            </Button>
          </div>
        </div>
      )
    case "pasting":
      return (
        <form
          className="flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault()
            void read(state.text, state)
          }}
        >
          <Textarea
            autoFocus
            rows={8}
            aria-label="Syllabus text"
            placeholder="Paste the schedule or the whole thing"
            value={state.text}
            onChange={(event) =>
              setState({ kind: "pasting", text: event.target.value })
            }
          />
          <div className="flex gap-2">
            <Button type="submit" size="lg" disabled={!state.text.trim()}>
              Find my deadlines
            </Button>
            <Button
              size="lg"
              variant="quiet"
              onClick={() => setState({ kind: "dropping" })}
            >
              Back
            </Button>
          </div>
        </form>
      )
    case "reading":
      return (
        <div className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-card bg-surface">
          <Spinner />
          <p className="font-medium">Finding every deadline…</p>
        </div>
      )
    case "reviewing":
      return (
        <ReviewCourse
          found={state.course}
          onSaved={onSaved}
          onBack={() => setState({ kind: "dropping" })}
        />
      )
  }
}

function DropZone({ onFile }: { onFile: (file: File) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(false)

  function take(files: FileList | null) {
    const file = files?.[0]
    if (file) onFile(file)
  }

  return (
    <>
      <button
        type="button"
        onClick={() => input.current?.click()}
        onDragOver={(event) => {
          event.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(event) => {
          event.preventDefault()
          setOver(false)
          take(event.dataTransfer.files)
        }}
        className={clsx(
          "flex min-h-48 w-full press flex-col items-center justify-center gap-1 rounded-card p-6",
          over ? "bg-yellow" : "bg-surface hover:bg-surface-hover"
        )}
      >
        <Icon of={FileUploadIcon} className="mb-2 size-8" />
        <span className="text-lead font-semibold">
          {over ? "Let go" : "Drop your syllabus here"}
        </span>
        <span className="font-sub">or choose a PDF, Word or text file</span>
      </button>
      <input
        ref={input}
        type="file"
        hidden
        accept={FILE_TYPES}
        onChange={(event) => {
          take(event.target.files)
          event.target.value = ""
        }}
      />
    </>
  )
}
