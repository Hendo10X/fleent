"use client"

import { useState } from "react"
import { Button } from "@/ui/button"
import { Input } from "@/ui/field"

export function AddTask({ onAdd }: { onAdd: (title: string) => void }) {
  const [title, setTitle] = useState("")

  return (
    <form
      className="flex gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        if (!title.trim()) return
        onAdd(title.trim())
        setTitle("")
      }}
    >
      <Input
        aria-label="Add something due"
        placeholder="Lab report for Friday"
        maxLength={200}
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <Button type="submit" variant="quiet" size="lg">
        Add
      </Button>
    </form>
  )
}
