"use client"

import { CaretDown } from "@phosphor-icons/react"
import { Collapsible } from "@base-ui/react/collapsible"

export function Disclosure({
  title,
  children,
}: {
  title: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <Collapsible.Root>
      <Collapsible.Trigger className="group flex min-h-11 w-full press items-center justify-between gap-4 rounded-control py-2 text-left font-medium">
        {title}
        <CaretDown
          weight="bold"
          className="size-4 shrink-0 text-ink-soft transition-transform group-data-panel-open:rotate-180"
        />
      </Collapsible.Trigger>
      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 data-ending-style:h-0 data-starting-style:h-0">
        {children}
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
