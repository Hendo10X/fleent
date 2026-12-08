"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform, type MotionValue } from "motion/react"

/** A paragraph that darkens word by word as it is scrolled past. */
export function Statement({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 85%", "end 45%"],
  })
  const words = children.split(" ")

  return (
    <p
      ref={ref}
      className="mx-auto max-w-2xl text-center font-sans text-title font-semibold text-balance sm:text-section"
    >
      {words.map((word, index) => (
        <Word
          key={index}
          progress={scrollYProgress}
          from={index / words.length}
          to={(index + 1) / words.length}
        >
          {word}
        </Word>
      ))}
    </p>
  )
}

function Word({
  progress,
  from,
  to,
  children,
}: {
  progress: MotionValue<number>
  from: number
  to: number
  children: string
}) {
  const color = useTransform(progress, [from, to], ["#b4b4b4", "#1b1b1b"])
  return <motion.span style={{ color }}>{children} </motion.span>
}
