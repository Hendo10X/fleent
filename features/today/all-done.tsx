"use client"

import { motion } from "motion/react"

export function AllDone() {
  return (
    <section className="flex h-full min-h-64 flex-col justify-between gap-8 rounded-panel bg-surface p-6">
      <motion.span
        aria-hidden
        className="flex size-20 items-center justify-center rounded-full bg-green"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", bounce: 0.35, duration: 0.7 }}
      >
        <svg viewBox="0 0 12 12" className="size-10">
          <motion.path
            d="M2.5 6.5 5 9l4.5-5.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.4, delay: 0.25 }}
          />
        </svg>
      </motion.span>
      <div>
        <h2 className="text-section">That&apos;s everything.</h2>
        <p className="mt-2 text-ink-soft">
          Close the laptop. The rest of the day is yours.
        </p>
      </div>
    </section>
  )
}
