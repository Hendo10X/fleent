"use client"

import { Tabs as Base } from "@base-ui/react/tabs"

type Tab = { name: string; count?: number; content: React.ReactNode }

/** One list at a time. `aside` sits at the far end of the tabs. */
export function Tabs({
  tabs,
  aside,
}: {
  tabs: Tab[]
  aside?: React.ReactNode
}) {
  return (
    <Base.Root defaultValue={tabs[0].name}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Base.List className="relative flex rounded-control bg-surface p-1">
          {tabs.map(({ name, count }) => (
            <Base.Tab
              key={name}
              value={name}
              className="relative z-1 flex h-8 items-center gap-1.5 rounded-control px-3 text-small font-medium whitespace-nowrap text-ink-soft transition-colors data-active:text-ink max-sm:px-2.5 pointer-coarse:h-10"
            >
              {name}
              {count !== undefined && count > 0 && (
                <span className="tabular-nums">{count}</span>
              )}
            </Base.Tab>
          ))}
          <Base.Indicator className="absolute top-1 bottom-1 left-(--active-tab-left) w-(--active-tab-width) rounded-control bg-canvas transition-[left,width] duration-200" />
        </Base.List>
        {aside}
      </div>
      {tabs.map(({ name, content }) => (
        <Base.Panel key={name} value={name} className="mt-4 outline-none">
          {content}
        </Base.Panel>
      ))}
    </Base.Root>
  )
}
