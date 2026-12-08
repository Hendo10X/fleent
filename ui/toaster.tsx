"use client"

import { Alert02Icon, Tick02Icon } from "@hugeicons/core-free-icons"
import { Toaster as Sonner } from "sonner"
import { Icon } from "@/ui/icon"

/** toast.success when something happened, toast.error when it didn't. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-right"
      icons={{
        success: (
          <span className="flex size-6 items-center justify-center rounded-full bg-green text-ink">
            <Icon of={Tick02Icon} className="size-4" />
          </span>
        ),
        error: (
          <span className="flex size-6 items-center justify-center rounded-full bg-yellow text-ink">
            <Icon of={Alert02Icon} className="size-4" />
          </span>
        ),
      }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full items-center gap-3 rounded-card bg-ink px-4 py-3 text-canvas sm:w-90",
          title: "text-small font-medium",
          description: "font-sub text-small",
          content: "flex-1",
          icon: "size-6",
          actionButton:
            "press h-8 shrink-0 rounded-control bg-canvas px-3 text-small font-medium text-ink",
        },
      }}
    />
  )
}
