"use client"

import { useEffect, useState } from "react"
import { motion } from "motion/react"
import { clsx } from "clsx"

/** Glides to whichever element in the scene carries `data-spot={spot}`. */
export function Cursor({
  name,
  tone,
  spot,
  pressing,
  scene,
}: {
  name: string
  tone: "ink" | "purple"
  spot: string
  pressing: boolean
  scene: React.RefObject<HTMLElement | null>
}) {
  const [at, setAt] = useState<{ x: number; y: number } | null>(null)
  const [nearEdge, setNearEdge] = useState(false)

  useEffect(() => {
    const root = scene.current
    const target = root?.querySelector(`[data-spot="${spot}"]`)
    if (!root || !target) return

    const place = () => {
      const frame = root.getBoundingClientRect()
      const box = target.getBoundingClientRect()
      // Not shown at this screen size, so stay put.
      if (box.width === 0) return
      const x = box.left - frame.left + box.width * 0.6
      setNearEdge(x > frame.width - 72)
      setAt({
        x,
        y: box.top - frame.top + box.height * 0.6,
      })
    }
    const observer = new ResizeObserver(place)
    observer.observe(root)
    return () => observer.disconnect()
  }, [scene, spot])

  if (!at) return null
  return (
    <motion.div
      className="pointer-events-none absolute top-0 left-0 z-10"
      initial={at}
      animate={{ ...at, scale: pressing ? 0.85 : 1 }}
      style={{ originX: 0, originY: 0 }}
      transition={{
        type: "spring",
        bounce: 0.1,
        duration: 0.9,
        scale: { duration: 0.15 },
      }}
    >
      <svg
        viewBox="0 0 24 24"
        className={clsx(
          "size-7 stroke-canvas",
          tone === "ink" ? "fill-ink" : "fill-purple"
        )}
      >
        <path
          d="M3 2.5 21 10l-7.8 2.9L10 21Z"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={clsx(
          "absolute top-6 rounded-control px-2 py-0.5 text-small font-medium text-canvas",
          nearEdge ? "right-5" : "left-5",
          tone === "ink" ? "bg-ink" : "bg-purple"
        )}
      >
        {name}
      </span>
    </motion.div>
  )
}
