"use client"

import { clsx } from "clsx"
import { Icon, type IconShape } from "@/ui/icon"

/** Pick exactly one of a few. With an icon, the label is only read aloud. */
export function Choice<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string; icon?: IconShape }[]
  onChange: (value: T) => void
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex rounded-control bg-surface p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          aria-label={option.label}
          title={option.icon && option.label}
          onClick={() => onChange(option.value)}
          className={clsx(
            "flex h-8 press items-center justify-center rounded-control text-small font-medium whitespace-nowrap pointer-coarse:h-10",
            option.icon ? "w-9 pointer-coarse:w-10" : "flex-1 px-3",
            option.value === value
              ? "bg-canvas"
              : "text-ink-soft hover:text-ink"
          )}
        >
          {option.icon ? <Icon of={option.icon} /> : option.label}
        </button>
      ))}
    </div>
  )
}
