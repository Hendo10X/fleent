import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react"

export type IconShape = IconSvgElement

/** Every icon in Fleent: one set, one stroke. Size it with a class. */
export function Icon({
  of,
  className = "size-5",
}: {
  of: IconShape
  className?: string
}) {
  return (
    <HugeiconsIcon
      icon={of}
      strokeWidth={1.8}
      className={`shrink-0 ${className}`}
      aria-hidden
    />
  )
}
