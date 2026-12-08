"use client"

import Link from "next/link"
import { Notification03Icon } from "@hugeicons/core-free-icons"
import { Popover } from "@base-ui/react/popover"
import { z } from "zod"
import type { Notice } from "@/features/notices/notices"
import { useDevice } from "@/lib/use-device"
import { IconButton } from "@/ui/button"
import { Icon } from "@/ui/icon"
import { POPUP } from "@/ui/menu"

const Seen = z.array(z.string())

/** The number is what's new since it was last opened. */
export function NoticeBell({
  notices,
  userId,
}: {
  notices: Notice[]
  userId: string
}) {
  const [seen, setSeen] = useDevice(`fleent:seen:${userId}`, Seen, [])
  const unread =
    seen === null ? 0 : notices.filter(({ id }) => !seen.includes(id)).length

  return (
    <Popover.Root
      onOpenChange={(open) => {
        // Only today's ids are worth remembering.
        if (open) setSeen(notices.map(({ id }) => id))
      }}
    >
      <Popover.Trigger
        render={
          <IconButton
            label={
              unread > 0 ? `Notifications, ${unread} new` : "Notifications"
            }
            className="relative"
          >
            <Icon of={Notification03Icon} />
            {unread > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-orange px-1 text-[11px] leading-none font-semibold text-canvas tabular-nums">
                {unread}
              </span>
            )}
          </IconButton>
        }
      />
      <Popover.Portal>
        <Popover.Positioner
          align="start"
          sideOffset={6}
          collisionPadding={12}
          className="z-50"
        >
          <Popover.Popup className={`${POPUP} w-80 max-w-[calc(100vw-24px)]`}>
            <Popover.Title className="px-3 pt-2 pb-1 text-lead">
              Notifications
            </Popover.Title>
            {notices.length === 0 ? (
              <p className="px-3 pb-3 text-ink-soft">
                All quiet. Fleent only speaks up when something needs you.
              </p>
            ) : (
              <ul className="max-h-96 overflow-y-auto">
                {notices.map(({ id, title, body, href }) => (
                  <li key={id}>
                    <Popover.Close
                      nativeButton={false}
                      render={
                        <Link
                          href={href}
                          className="block rounded-control px-3 py-2 hover:bg-surface-hover"
                        >
                          <span className="block font-medium">{title}</span>
                          <span className="block font-sub text-small text-ink-soft">
                            {body}
                          </span>
                        </Link>
                      }
                    />
                  </li>
                ))}
              </ul>
            )}
          </Popover.Popup>
        </Popover.Positioner>
      </Popover.Portal>
    </Popover.Root>
  )
}
