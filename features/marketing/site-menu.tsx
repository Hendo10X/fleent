"use client"

import { useState } from "react"
import Link from "next/link"
import { Dialog } from "@base-ui/react/dialog"
import { List, X } from "@phosphor-icons/react"
import { ButtonLink } from "@/ui/button"
import { Logo } from "@/ui/logo"

const TRIGGER =
  "-mr-2 flex size-11 press cursor-pointer items-center justify-center rounded-control"

/** The whole site from a phone: a sheet that drops from the top bar. */
export function SiteMenu({
  links,
}: {
  links: readonly { label: string; href: string }[]
}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open menu" className={`${TRIGGER} sm:hidden`}>
        <List className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Popup className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-canvas px-4 pb-6 transition-transform duration-350 ease-snap data-ending-style:-translate-y-full data-starting-style:-translate-y-full sm:hidden">
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <div className="flex h-16 shrink-0 items-center justify-between">
            <Link href="/" aria-label="Fleent home" onClick={close}>
              <Logo />
            </Link>
            <Dialog.Close aria-label="Close menu" className={TRIGGER}>
              <X className="size-6" />
            </Dialog.Close>
          </div>
          <nav aria-label="Main" className="flex flex-1 flex-col gap-1 pt-4">
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={close}
                className="py-2 text-title font-semibold"
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="grid gap-2 pt-8">
            <ButtonLink href="/login" size="lg" variant="quiet" onClick={close}>
              Log in
            </ButtonLink>
            <ButtonLink href="/signup" size="lg" onClick={close}>
              Get started
            </ButtonLink>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
