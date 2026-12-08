"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Add01Icon, Delete02Icon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { z } from "zod"
import { NotesScene } from "@/features/scenes/notes-scene"
import { Stage } from "@/features/scenes/stage"
import type { View } from "@/features/shell/preferences"
import { useView } from "@/features/shell/view-choice"
import { readDevice, writeDevice } from "@/lib/device-storage"
import { Button, IconButton } from "@/ui/button"
import { Empty } from "@/ui/empty"
import { Icon } from "@/ui/icon"
import { Screen } from "@/ui/screen"

const Note = z.object({
  id: z.string(),
  title: z.string().default(""),
  body: z.string().default(""),
  updatedAt: z.number().default(0),
})
type Note = z.infer<typeof Note>

/** Null until the notes have been read, so an unread list is never saved. */
function useNotes(storageKey: string) {
  const [notes, setNotes] = useState<Note[] | null>(null)
  const warned = useRef(false)

  useEffect(() => {
    // Local storage only exists after mount, so this has to be an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNotes(readDevice(storageKey, z.array(Note)) ?? [])
  }, [storageKey])

  function save(next: Note[]) {
    setNotes(next)
    if (!writeDevice(storageKey, next) && !warned.current) {
      warned.current = true
      toast.error("This browser isn't letting Fleent save notes.")
    }
  }

  return [notes, save] as const
}

export function NotesScreen({
  storageKey,
  view: initialView,
}: {
  storageKey: string
  view: View
}) {
  const [notes, save] = useNotes(storageKey)
  const [view, viewChoice] = useView(initialView)
  if (notes === null) return <Screen title="Notes">{null}</Screen>

  const add = () =>
    save([
      { id: crypto.randomUUID(), title: "", body: "", updatedAt: Date.now() },
      ...notes,
    ])
  const edit = (id: string, patch: Partial<Pick<Note, "title" | "body">>) =>
    save(
      notes.map((note) =>
        note.id === id ? { ...note, ...patch, updatedAt: Date.now() } : note
      )
    )

  return (
    <Screen
      title="Notes"
      actions={
        notes.length > 0 && (
          <>
            {viewChoice}
            <Button variant="dark" onClick={add}>
              <Icon of={Add01Icon} className="size-4" />
              New note
            </Button>
          </>
        )
      }
    >
      {notes.length === 0 && (
        <Empty
          picture={
            <Stage tone="yellow">
              <NotesScene />
            </Stage>
          }
          title="Get it out of your head"
          body="A stray thought goes here, and you go back to work. Kept on this device."
        >
          <Button size="lg" onClick={add}>
            Write one down
          </Button>
        </Empty>
      )}

      <ul
        className={
          view === "grid"
            ? "grid items-start gap-3 sm:grid-cols-2 lg:grid-cols-3"
            : "flex max-w-2xl flex-col gap-3"
        }
      >
        <AnimatePresence initial={false} mode="popLayout">
          {notes.map((note) => (
            <motion.li
              key={note.id}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-card bg-surface p-4"
            >
              <div className="flex items-center gap-2">
                <input
                  aria-label="Title"
                  placeholder="Title"
                  value={note.title}
                  onChange={(e) => edit(note.id, { title: e.target.value })}
                  className="min-w-0 flex-1 rounded-control bg-transparent text-lead font-semibold placeholder:text-ink-soft"
                />
                <IconButton
                  label={`Delete ${note.title || "note"}`}
                  onClick={() => {
                    save(notes.filter((other) => other.id !== note.id))
                    toast.success("Note deleted", {
                      action: { label: "Undo", onClick: () => save(notes) },
                    })
                  }}
                >
                  <Icon of={Delete02Icon} />
                </IconButton>
              </div>
              <textarea
                aria-label="Note"
                placeholder="Write it down before it goes"
                value={note.body}
                onChange={(e) => edit(note.id, { body: e.target.value })}
                className="mt-1 field-sizing-content min-h-12 w-full resize-none rounded-control bg-transparent font-sub placeholder:text-ink-soft"
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Screen>
  )
}
