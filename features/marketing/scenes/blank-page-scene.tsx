"use client"

import { useEffect } from "react"
import { animate, motion, useMotionValue, useTransform } from "motion/react"
import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const LENGTHS = [1800, 1500, 3600, 3000]
const SENTENCE = "Bread got expensive and everyone was angry about it."

/** A blank page stays blank until somebody asks a small enough question. */
export function BlankPageScene() {
  const { ref, beat } = useBeats(LENGTHS)
  const typed = useMotionValue(0)
  const text = useTransform(typed, (count) =>
    SENTENCE.slice(0, Math.round(count))
  )

  useEffect(() => {
    const playback = animate(typed, beat >= 2 ? SENTENCE.length : 0, {
      duration: beat === 2 ? 2.8 : 0,
      ease: "linear",
    })
    return () => playback.stop()
  }, [beat, typed])

  return (
    <Miniature ref={ref} className="sm:max-w-md sm:p-8">
      <p className="font-sans text-lead font-semibold sm:text-title">
        History essay
      </p>
      <p className="mt-3 min-h-12 text-body sm:text-lead">
        <motion.span>{text}</motion.span>
        <motion.span
          className="ml-0.5 inline-block h-[1em] w-0.5 bg-orange align-[-0.15em]"
          animate={{ opacity: [1, 1, 0, 0] }}
          transition={{
            duration: 1,
            times: [0, 0.5, 0.5, 1],
            ease: "linear",
            repeat: Infinity,
          }}
        />
      </p>
      <Appear when={beat > 0} className="mt-4">
        <div className="rounded-control bg-surface p-3 text-ink-soft">
          Why were people angry? One messy sentence.
        </div>
      </Appear>
    </Miniature>
  )
}
