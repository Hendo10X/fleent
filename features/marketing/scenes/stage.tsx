"use client"

import { motion } from "motion/react"
import { clsx } from "clsx"
import { easeSnap } from "@/ui/motion-root"

const TONES = {
  orange: "bg-orange",
  purple: "bg-purple",
  green: "bg-green",
  yellow: "bg-yellow",
}

export type Tone = keyof typeof TONES

/** One flat color with one white screen on it. Decorative, so hidden. */
export function Stage({
  tone,
  className = "h-64 sm:h-80",
  children,
}: {
  tone: Tone
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      aria-hidden
      inert
      className={clsx(
        "flex items-center justify-center rounded-card p-5 select-none",
        TONES[tone],
        className
      )}
    >
      {children}
    </div>
  )
}

/** The white screen a scene plays on. */
export function Miniature({
  ref,
  className,
  children,
}: {
  ref?: React.Ref<HTMLDivElement>
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      ref={ref}
      className={clsx(
        "w-full max-w-64 rounded-card bg-canvas p-4 text-small sm:max-w-72",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Keeps its space, then rises into it from behind a hard edge. */
export function Appear({
  when,
  className,
  children,
}: {
  when: boolean
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className="overflow-hidden">
      <motion.div
        className={className}
        initial={false}
        animate={{ y: when ? "0%" : "110%" }}
        transition={{ duration: when ? 0.4 : 0.2, ease: easeSnap }}
      >
        {children}
      </motion.div>
    </div>
  )
}
