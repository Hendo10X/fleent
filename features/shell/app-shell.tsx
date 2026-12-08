"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Cancel01Icon,
  Menu01Icon,
  SidebarLeftIcon,
} from "@hugeicons/core-free-icons"
import { Dialog } from "@base-ui/react/dialog"
import { clsx } from "clsx"
import type { Course } from "@/features/courses/model"
import { NoticeBell } from "@/features/notices/notice-bell"
import type { Notice } from "@/features/notices/notices"
import { Nav, type Student } from "@/features/shell/nav"
import type { Preferences } from "@/features/shell/preferences"
import { Search } from "@/features/shell/search"
import { useShortcut, useSidebar } from "@/features/shell/use-sidebar"
import type { Task } from "@/features/tasks/model"
import { IconButton } from "@/ui/button"
import { Icon } from "@/ui/icon"
import { Logo } from "@/ui/logo"

/** Navigation on grey, the work on a white sheet. */
export function AppShell({
  user,
  courses,
  tasks,
  notices,
  sidebar: initial,
  children,
}: {
  user: Student
  courses: Course[]
  tasks: Task[]
  notices: Notice[]
  sidebar: Preferences["sidebar"]
  children: React.ReactNode
}) {
  const sidebar = useSidebar(initial)
  const [searching, setSearching] = useState(false)
  useShortcut("k", () => setSearching(true))

  return (
    <div className="flex min-h-svh md:bg-surface">
      <aside
        className={clsx(
          "sticky top-0 hidden h-svh shrink-0 overflow-hidden transition-[width] duration-250 md:block",
          sidebar.closed ? "w-17" : "w-66"
        )}
      >
        <div className={clsx("h-full", !sidebar.closed && "w-66")}>
          <Nav
            user={user}
            courses={courses}
            closed={sidebar.closed}
            onSearch={() => setSearching(true)}
            top={
              <>
                <NoticeBell notices={notices} userId={user.id} />
                <IconButton
                  label={sidebar.closed ? "Open sidebar" : "Close sidebar"}
                  aria-expanded={!sidebar.closed}
                  onClick={sidebar.toggle}
                >
                  <Icon of={SidebarLeftIcon} />
                </IconButton>
              </>
            }
          />
        </div>
      </aside>

      <div className="min-w-0 flex-1 md:m-2 md:ml-0 md:rounded-panel md:bg-canvas">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-canvas px-4 sm:px-6 md:hidden">
          <Link href="/dashboard" aria-label="Today">
            <Logo />
          </Link>
          <div className="flex items-center gap-1">
            <NoticeBell notices={notices} userId={user.id} />
            <Drawer>
              {(close) => (
                <Nav
                  user={user}
                  courses={courses}
                  onSearch={() => {
                    close()
                    setSearching(true)
                  }}
                  top={
                    <IconButton label="Close menu" onClick={close}>
                      <Icon of={Cancel01Icon} className="size-6" />
                    </IconButton>
                  }
                />
              )}
            </Drawer>
          </div>
        </header>
        {children}
      </div>

      <Search
        open={searching}
        onOpenChange={setSearching}
        courses={courses}
        tasks={tasks}
      />
    </div>
  )
}

/** Phones: the whole sidebar, in from the side. Any link closes it. */
function Drawer({
  children,
}: {
  children: (close: () => void) => React.ReactNode
}) {
  const [open, setOpen] = useState(false)
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label="Open menu"
        className="-mr-2 flex size-11 press items-center justify-center rounded-control"
      >
        <Icon of={Menu01Icon} className="size-6" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scrim transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 md:hidden" />
        <Dialog.Popup
          className="fixed inset-y-0 right-0 z-50 w-[min(20rem,86vw)] bg-surface pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-snap outline-none data-ending-style:translate-x-full data-starting-style:translate-x-full md:hidden"
          onClick={(event) => {
            // The page you're already on is a link too.
            if ((event.target as Element).closest("a")) setOpen(false)
          }}
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          {children(() => setOpen(false))}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
