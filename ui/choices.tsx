"use client"

import { clsx } from "clsx"

/** Pick exactly one of a few big answers. */
export function Choices<T extends number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string
  value: T
  options: { value: T; label: string }[]
  onChange: (value: T) => void
}) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={clsx(
            "h-16 press rounded-card text-lead font-semibold",
            option.value === value
              ? "bg-ink text-canvas"
              : "bg-surface hover:bg-surface-hover"
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
