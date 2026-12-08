"use client"

import { motion } from "motion/react"
import { clsx } from "clsx"

export function Check({
  checked,
  label,
  onChange,
}: {
  checked: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className="-m-2 flex size-10 shrink-0 press items-center justify-center pointer-coarse:size-11"
    >
      <CheckMark checked={checked} />
    </button>
  )
}

export function CheckMark({ checked }: { checked: boolean }) {
  return (
    <span
      className={clsx(
        "flex size-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
        checked ? "border-green bg-green" : "border-ink-soft"
      )}
    >
      <svg viewBox="0 0 12 12" className="size-3.5" aria-hidden>
        <motion.path
          d="M2.5 6.5 5 9l4.5-5.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: checked ? 1 : 0, opacity: checked ? 1 : 0 }}
        />
      </svg>
    </span>
  )
}
