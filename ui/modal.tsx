"use client"

import { Cancel01Icon } from "@hugeicons/core-free-icons"
import { Dialog } from "@base-ui/react/dialog"
import { IconButton } from "@/ui/button"
import { Icon } from "@/ui/icon"

/** Centered on a desk, up from the bottom on a phone. */
export function Modal({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}) {
  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scrim transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[90svh] overflow-y-auto rounded-t-panel bg-canvas p-6 transition-[translate,scale,opacity] duration-250 ease-snap outline-none max-sm:data-ending-style:translate-y-full max-sm:data-starting-style:translate-y-full sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-full sm:max-w-lg sm:-translate-1/2 sm:rounded-panel sm:data-ending-style:scale-95 sm:data-ending-style:opacity-0 sm:data-starting-style:scale-95 sm:data-starting-style:opacity-0">
          <div className="mb-5 flex items-center justify-between gap-4">
            <Dialog.Title className="text-lead">{title}</Dialog.Title>
            <Dialog.Close
              render={
                <IconButton label="Close" className="-mr-2">
                  <Icon of={Cancel01Icon} />
                </IconButton>
              }
            />
          </div>
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
