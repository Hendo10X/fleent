"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  CalendarCheck,
  ListChecks,
  NotePencil,
  Timer,
  type Icon,
} from "@phosphor-icons/react"
import { clsx } from "clsx"
import { Avatar } from "@/features/account/avatar"
import { Logo } from "@/ui/logo"

const LINKS: { label: string; href: string; icon: Icon }[] = [
  { label: "Today", href: "/dashboard", icon: ListChecks },
  { label: "Focus", href: "/dashboard/focus", icon: Timer },
  { label: "Notes", href: "/dashboard/notes", icon: NotePencil },
  { label: "This week", href: "/dashboard/digest", icon: CalendarCheck },
]

const SETTINGS = "/dashboard/settings"

type Props = { user: { name: string; image: string | null } }

/** Desktop: everything down the side. */
export function Sidebar({ user }: Props) {
  const pathname = usePathname()
  return (
    <aside className="sticky top-0 hidden h-svh w-56 shrink-0 flex-col p-3 md:flex">
      <Link href="/dashboard" aria-label="Today" className="px-3 pt-3 pb-6">
        <Logo />
      </Link>
      <nav aria-label="Main" className="flex flex-1 flex-col gap-1">
        {LINKS.map(({ label, href, icon: Icon }) => {
          const active = pathname === href
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={clsx(
                "flex h-10 press items-center gap-3 rounded-control px-3 font-medium",
                active
                  ? "bg-surface-hover"
                  : "text-ink-soft hover:bg-surface-hover hover:text-ink"
              )}
            >
              <Icon weight={active ? "fill" : "regular"} className="size-5" />
              {label}
            </Link>
          )
        })}
      </nav>
      <Link
        href={SETTINGS}
        aria-label="Settings"
        aria-current={pathname === SETTINGS ? "page" : undefined}
        className={clsx(
          "flex h-12 press items-center gap-3 rounded-control px-3 font-medium hover:bg-surface-hover",
          pathname === SETTINGS && "bg-surface-hover"
        )}
      >
        <Avatar user={user} size={28} />
        <span className="truncate">{user.name}</span>
      </Link>
    </aside>
  )
}

/** Phone, top: who you are and where settings live. */
export function TopBar({ user }: Props) {
  return (
    <header className="flex h-16 items-center justify-between px-4 sm:px-6 md:hidden">
      <Link href="/dashboard" aria-label="Today">
        <Logo />
      </Link>
      <Link
        href={SETTINGS}
        aria-label="Settings"
        className="-mr-2 flex size-11 press items-center justify-center"
      >
        <Avatar user={user} size={32} />
      </Link>
    </header>
  )
}

/** Phone, bottom: four places, edge to edge, always labelled. */
export function TabBar() {
  const pathname = usePathname()
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-40 flex bg-surface pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      {LINKS.map(({ label, href, icon: Icon }) => {
        const active = pathname === href
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={clsx(
              "flex h-16 flex-1 press flex-col items-center justify-center gap-0.5 text-small font-medium whitespace-nowrap",
              !active && "text-ink-soft"
            )}
          >
            <Icon
              weight={active ? "fill" : "regular"}
              className={clsx("size-6", active && "text-orange")}
            />
            {label}
          </Link>
        )
      })}
    </nav>
  )
}
