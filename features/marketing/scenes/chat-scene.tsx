"use client"

import { motion } from "motion/react"
import { clsx } from "clsx"
import { Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

type Message = { from: "you" | "fleent"; text: string }

const LENGTHS = [700, 1300, 1200, 1300, 3200]

const MORNING: Message[] = [
  { from: "fleent", text: "Morning. Start with the rubric. It's two minutes." },
  { from: "you", text: "done" },
  { from: "fleent", text: "Nice. One sentence next, as messy as you like." },
  { from: "you", text: "ok" },
]

const REFUSAL: Message[] = [
  { from: "you", text: "Can you just write my essay?" },
  { from: "fleent", text: "That part stays yours. I'll make it smaller." },
  { from: "fleent", text: "In five words, who was angry in 1848?" },
  { from: "you", text: "workers, students, everyone broke" },
]

export function MorningScene() {
  return <Chat messages={MORNING} />
}

export function RefusalScene() {
  return <Chat messages={REFUSAL} />
}

function Chat({ messages }: { messages: Message[] }) {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref} className="flex flex-col">
      {messages.map(({ from, text }, index) => {
        const sameAsLast = messages[index - 1]?.from === from
        const sameAsNext = messages[index + 1]?.from === from
        return (
          <motion.div
            key={text}
            initial={false}
            animate={{ scale: beat > index ? 1 : 0 }}
            transition={{ type: "spring", bounce: 0.15, duration: 0.35 }}
            style={{ originX: from === "you" ? 1 : 0, originY: 1 }}
            className={clsx(
              "relative isolate max-w-[80%] px-3.5 py-2",
              index > 0 && (sameAsLast ? "mt-1" : "mt-3"),
              from === "you" ? "self-end" : "self-start"
            )}
          >
            <Bubble from={from} tail={!sameAsNext} />
            {text}
          </motion.div>
        )
      })}
    </Miniature>
  )
}

/** The shape behind a message. Only the last of a run has a tail. */
function Bubble({ from, tail }: { from: Message["from"]; tail: boolean }) {
  return (
    <span
      className={clsx(
        "absolute inset-0 -z-10 rounded-[18px]",
        from === "you"
          ? "bg-green fill-green"
          : "-scale-x-100 bg-surface-hover fill-surface-hover"
      )}
    >
      {tail && (
        <svg
          viewBox="0 0 16 16"
          className="absolute -right-1.5 bottom-0 size-4"
        >
          <path d="M10 0c0 8 2 13 6 16-5 .5-10-1-13-4V0Z" />
        </svg>
      )}
    </span>
  )
}
