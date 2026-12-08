"use client"

import { useState } from "react"
import { GridViewIcon, ListViewIcon } from "@hugeicons/core-free-icons"
import { savePreference, type View } from "@/features/shell/preferences"
import { Choice } from "@/ui/choice"

const OPTIONS: React.ComponentProps<typeof Choice<View>>["options"] = [
  { value: "grid", label: "Grid", icon: GridViewIcon },
  { value: "list", label: "List", icon: ListViewIcon },
]

export function useView(initial: View) {
  const [view, setView] = useState(initial)
  const choice = (
    <Choice
      label="Display"
      value={view}
      options={OPTIONS}
      onChange={(next) => {
        setView(next)
        savePreference("view", next)
      }}
    />
  )
  return [view, choice] as const
}
