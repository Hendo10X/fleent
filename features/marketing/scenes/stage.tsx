"use client"

import { motion } from "motion/react"
import { clsx } from "clsx"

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
  className = "h-80",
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
        "w-full max-w-72 rounded-card bg-canvas p-4 text-small",
        className
      )}
    >
      {children}
    </div>
  )
}

/** Keeps its space and arrives when the scene gets to it. */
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
    <motion.div
      className={className}
      initial={false}
      animate={{ opacity: when ? 1 : 0, y: when ? 0 : 8 }}
      transition={{ duration: when ? 0.45 : 0.15 }}
    >
      {children}
    </motion.div>
  )
}
