"use client"

import { ArrowUpRight01Icon, Cancel01Icon } from "@hugeicons/core-free-icons"
import { z } from "zod"
import { useDevice } from "@/lib/use-device"
import { ButtonLink, IconButton } from "@/ui/button"
import { Icon } from "@/ui/icon"

const CARDS = {
  syllabus: {
    title: "Add your syllabus",
    body: "Fleent finds every deadline in it and plans the semester.",
    action: "Add it",
    href: "/dashboard/courses?add=1",
  },
  calendar: {
    title: "See it in your calendar",
    body: "Take your deadlines to Google, Apple or Outlook.",
    action: "Try it out",
    href: "/dashboard/integrations",
  },
}

/** One suggestion at a time, until it's dismissed. */
export function SidebarCard({ card }: { card: keyof typeof CARDS }) {
  const [dismissed, setDismissed] = useDevice(
    "fleent:dismissed",
    z.array(z.string()),
    []
  )
  if (dismissed === null || dismissed.includes(card)) return null
  const { title, body, action, href } = CARDS[card]

  return (
    <section className="relative rounded-card bg-canvas p-4">
      <IconButton
        label="Dismiss"
        className="absolute top-1.5 right-1.5"
        onClick={() => setDismissed([...dismissed, card])}
      >
        <Icon of={Cancel01Icon} className="size-4" />
      </IconButton>
      <p className="text-small text-ink-soft">New</p>
      <h2 className="mt-1 text-body">{title}</h2>
      <p className="mt-0.5 text-small text-ink-soft">{body}</p>
      <ButtonLink href={href} variant="quiet" className="mt-3">
        {action}
        <Icon of={ArrowUpRight01Icon} className="size-4" />
      </ButtonLink>
    </section>
  )
}
