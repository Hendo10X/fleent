"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search01Icon, Task01Icon } from "@hugeicons/core-free-icons"
import { Autocomplete } from "@base-ui/react/autocomplete"
import { Dialog } from "@base-ui/react/dialog"
import type { Course } from "@/features/courses/model"
import { COURSES, LINKS, type NavLink } from "@/features/shell/links"
import type { Task } from "@/features/tasks/model"
import { Icon } from "@/ui/icon"

const toText = (place: NavLink) => place.label

/** Every page, course and piece of work, one keystroke away. */
export function Search({
  open,
  onOpenChange,
  courses,
  tasks,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  courses: Course[]
  tasks: Task[]
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")

  const places: NavLink[] = [
    ...LINKS,
    ...courses.map(({ id, name }) => ({
      label: name,
      href: `${COURSES.href}/${id}`,
      icon: COURSES.icon,
    })),
    ...tasks
      .filter((task) => !task.done)
      .map(({ id, title }) => ({
        label: title,
        href: `/dashboard/focus?task=${id}`,
        icon: Task01Icon,
      })),
  ]

  function change(next: boolean) {
    onOpenChange(next)
    if (!next) setQuery("")
  }

  return (
    <Dialog.Root open={open} onOpenChange={change}>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-scrim transition-opacity data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed inset-x-4 top-[12svh] z-50 mx-auto flex max-h-[60svh] max-w-lg flex-col rounded-panel bg-canvas p-2 shadow-pop outline-none">
          <Dialog.Title className="sr-only">Search</Dialog.Title>
          <Autocomplete.Root
            open
            inline
            items={places}
            value={query}
            onValueChange={setQuery}
            itemToStringValue={toText}
            autoHighlight="always"
            keepHighlight
          >
            <div className="flex h-12 items-center gap-3 px-3">
              <Icon of={Search01Icon} className="size-5 text-ink-soft" />
              <Autocomplete.Input
                autoFocus
                aria-label="Search"
                placeholder="Find a page, course or assignment"
                className="min-w-0 flex-1 bg-transparent font-sub text-body outline-none placeholder:text-ink-soft max-sm:text-[16px]"
              />
            </div>
            <Autocomplete.Empty className="px-3 text-ink-soft not-empty:py-3">
              Nothing by that name.
            </Autocomplete.Empty>
            <Autocomplete.List className="overflow-y-auto">
              {(place: NavLink) => (
                <Autocomplete.Item
                  key={place.href}
                  value={place}
                  className="flex min-h-11 cursor-default items-center gap-3 rounded-card px-3 font-medium outline-none select-none data-highlighted:bg-surface-hover"
                  onClick={() => {
                    change(false)
                    router.push(place.href)
                  }}
                >
                  <Icon of={place.icon} />
                  <span className="truncate">{place.label}</span>
                </Autocomplete.Item>
              )}
            </Autocomplete.List>
          </Autocomplete.Root>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
