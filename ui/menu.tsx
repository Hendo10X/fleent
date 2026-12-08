"use client"

import Link from "next/link"
import { Menu as Base } from "@base-ui/react/menu"
import { Icon, type IconShape } from "@/ui/icon"

export const POPUP =
  "z-50 origin-(--transform-origin) rounded-card bg-canvas p-1.5 shadow-pop outline-none transition-[scale,opacity] duration-150 data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0"

const ITEM =
  "flex h-10 w-full cursor-default items-center gap-3 rounded-control px-3 font-medium outline-none select-none data-highlighted:bg-surface-hover"

/** A button that opens a short list. Pass the button as `trigger`. */
export function Menu({
  trigger,
  align = "end",
  children,
}: {
  trigger: React.ReactElement
  align?: "start" | "end"
  children: React.ReactNode
}) {
  return (
    <Base.Root>
      <Base.Trigger render={trigger} />
      <Base.Portal>
        <Base.Positioner align={align} sideOffset={6} className="z-50">
          <Base.Popup className={`${POPUP} min-w-52`}>{children}</Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Base.Root>
  )
}

export function MenuItem({
  icon,
  onClick,
  children,
}: {
  icon: IconShape
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Base.Item className={ITEM} onClick={onClick}>
      <Icon of={icon} />
      {children}
    </Base.Item>
  )
}

export function MenuLink({
  icon,
  href,
  children,
}: {
  icon: IconShape
  href: string
  children: React.ReactNode
}) {
  return (
    <Base.Item className={ITEM} render={<Link href={href} />}>
      <Icon of={icon} />
      {children}
    </Base.Item>
  )
}
