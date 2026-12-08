"use client"

import { useEffect, useRef, useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Trash } from "@phosphor-icons/react"
import { toast } from "sonner"
import { z } from "zod"
import { readDevice, writeDevice } from "@/lib/device-storage"
import { Button, IconButton } from "@/ui/button"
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

export function NotesScreen({ storageKey }: { storageKey: string }) {
  const [notes, save] = useNotes(storageKey)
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
    <Screen title="Notes">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="text-ink-soft">Kept on this device only.</p>
        <Button onClick={add}>New note</Button>
      </div>

      <ul className="flex flex-col gap-4">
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
                  onClick={() =>
                    save(notes.filter((other) => other.id !== note.id))
                  }
                >
                  <Trash className="size-5" />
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
