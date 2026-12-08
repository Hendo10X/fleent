"use client"

import { MotionConfig } from "motion/react"

export const easeSnap = [0.22, 1, 0.36, 1] as const

/** One default transition and one reduced-motion policy for every animation. */
export function MotionRoot({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.25, ease: easeSnap }}
    >
      {children}
    </MotionConfig>
  )
}
