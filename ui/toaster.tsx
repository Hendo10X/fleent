"use client"

import { Toaster as Sonner } from "sonner"

export function Toaster() {
  return (
    <Sonner
      position="top-center"
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-3 rounded-card bg-ink px-4 py-3 text-canvas",
          title: "text-small font-medium",
          description: "font-sub text-small",
        },
      }}
    />
  )
}
