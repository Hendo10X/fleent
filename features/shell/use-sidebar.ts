"use client"

import { useEffect, useState } from "react"
import { savePreference, type Preferences } from "@/features/shell/preferences"

/** Open or closed, remembered. Ctrl or Cmd + B switches it. */
export function useSidebar(initial: Preferences["sidebar"]) {
  const [state, setState] = useState(initial)

  function toggle() {
    const next = state === "open" ? "closed" : "open"
    setState(next)
    savePreference("sidebar", next)
  }

  useShortcut("b", toggle)
  return { closed: state === "closed", toggle }
}

export function useShortcut(key: string, run: () => void) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== key) return
      if (!event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      run()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  })
}
