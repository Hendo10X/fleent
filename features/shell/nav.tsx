"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ArrowDown01Icon,
  HelpCircleIcon,
  Logout01Icon,
  Search01Icon,
  Settings01Icon,
} from "@hugeicons/core-free-icons"
import { Collapsible } from "@base-ui/react/collapsible"
import { clsx } from "clsx"
import { Avatar } from "@/features/account/avatar"
import { useSignOut } from "@/features/account/use-sign-out"
import type { Course } from "@/features/courses/model"
import { COURSES, LINKS, type NavLink } from "@/features/shell/links"
import { SidebarCard } from "@/features/shell/sidebar-card"
import { Icon } from "@/ui/icon"
import { Menu, MenuItem, MenuLink } from "@/ui/menu"

export type Student = {
  id: string
  name: string
  email: string
  image: string | null
}

const SETTINGS = {
  label: "Settings",
  href: "/dashboard/settings",
  icon: Settings01Icon,
}
const GUIDE = {
  label: "How Fleent works",
  href: "/onboarding",
  icon: HelpCircleIcon,
}

/**
 * Everything in the sidebar, top to bottom: you, search, places, one
 * suggestion, settings. Closed, it keeps only the icons.
 */
export function Nav({
  user,
  courses,
  closed = false,
  top,
  onSearch,
}: {
  user: Student
  courses: Course[]
  closed?: boolean
  /** Buttons that sit beside your name. */
  top: React.ReactNode
  onSearch: () => void
}) {
  return (
    <div
      className={clsx(
        "flex h-full flex-col gap-4 overflow-x-hidden overflow-y-auto p-3",
        closed && "items-center"
      )}
    >
      <div
        className={clsx(
          "flex items-center gap-0.5",
          closed && "flex-col gap-2"
        )}
      >
        <Profile user={user} closed={closed} />
        {top}
      </div>

      <button
        type="button"
        aria-label="Search"
        title={closed ? "Search" : undefined}
        onClick={onSearch}
        className={clsx(
          "flex h-10 shrink-0 press items-center rounded-control bg-surface-hover text-ink-soft hover:text-ink",
          closed ? "w-10 justify-center" : "gap-3 px-3"
        )}
      >
        <Icon of={Search01Icon} />
        {!closed && (
          <>
            <span className="flex-1 text-left font-medium">Search</span>
            <kbd className="font-sub text-small pointer-coarse:hidden">
              Ctrl K
            </kbd>
          </>
        )}
      </button>

      <nav aria-label="Main" className="flex flex-col gap-0.5">
        {LINKS.map((link) =>
          link === COURSES && courses.length > 0 && !closed ? (
            <CourseLinks key={link.href} courses={courses} />
          ) : (
            <Place key={link.href} {...link} closed={closed} />
          )
        )}
      </nav>

      <div className="mt-auto flex flex-col gap-4 pt-4">
        {!closed && (
          <SidebarCard card={courses.length === 0 ? "syllabus" : "calendar"} />
        )}
        <div className="flex flex-col gap-0.5">
          <Place {...SETTINGS} closed={closed} />
          <Place {...GUIDE} closed={closed} />
        </div>
      </div>
    </div>
  )
}

function Profile({ user, closed }: { user: Student; closed: boolean }) {
  const { signOut } = useSignOut()
  return (
    <Menu
      align="start"
      trigger={
        <button
          type="button"
          aria-label={`${user.name}, account`}
          className={clsx(
            "flex h-11 press items-center rounded-control hover:bg-surface-hover",
            closed ? "w-11 justify-center" : "min-w-0 flex-1 gap-2.5 px-2"
          )}
        >
          <Avatar user={user} size={28} />
          {!closed && (
            <>
              <span className="truncate font-semibold">{user.name}</span>
              <Icon of={ArrowDown01Icon} className="size-4 text-ink-soft" />
            </>
          )}
        </button>
      }
    >
      <p className="max-w-64 truncate px-3 py-2 text-small text-ink-soft">
        {user.email}
      </p>
      <MenuLink icon={SETTINGS.icon} href={SETTINGS.href}>
        {SETTINGS.label}
      </MenuLink>
      <MenuItem icon={Logout01Icon} onClick={signOut}>
        Log out
      </MenuItem>
    </Menu>
  )
}

const ROW = "flex h-10 shrink-0 press items-center rounded-control font-medium"
const tone = (active: boolean) =>
  active
    ? "bg-surface-hover text-ink"
    : "text-ink-soft hover:bg-surface-hover hover:text-ink"

function Place({ label, href, icon, closed }: NavLink & { closed: boolean }) {
  const active = usePathname() === href
  return (
    <Link
      href={href}
      aria-label={label}
      title={closed ? label : undefined}
      aria-current={active ? "page" : undefined}
      className={clsx(
        ROW,
        tone(active),
        closed ? "w-10 justify-center" : "gap-3 px-3"
      )}
    >
      <Icon of={icon} className={clsx("size-5", active && "text-orange")} />
      {!closed && <span className="truncate">{label}</span>}
    </Link>
  )
}

function CourseLinks({ courses }: { courses: Course[] }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(true)
  const active = pathname === COURSES.href

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <div className={clsx(ROW, tone(active))}>
        <Link
          href={COURSES.href}
          aria-current={active ? "page" : undefined}
          className="flex h-full flex-1 items-center gap-3 pl-3"
        >
          <Icon
            of={COURSES.icon}
            className={clsx("size-5", active && "text-orange")}
          />
          {COURSES.label}
        </Link>
        <Collapsible.Trigger
          aria-label={open ? "Hide courses" : "Show courses"}
          className="group flex h-full w-10 items-center justify-center"
        >
          <Icon
            of={ArrowDown01Icon}
            className="size-4 transition-transform group-data-panel-open:rotate-180"
          />
        </Collapsible.Trigger>
      </div>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
        <div className="mt-0.5 flex flex-col gap-0.5 pl-8">
          {courses.map(({ id, name }) => {
            const href = `${COURSES.href}/${id}`
            const here = pathname === href
            return (
              <Link
                key={id}
                href={href}
                aria-current={here ? "page" : undefined}
                className={clsx(
                  "flex h-9 press items-center rounded-control px-3 text-small font-medium",
                  tone(here)
                )}
              >
                <span className="truncate">{name}</span>
              </Link>
            )
          })}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
