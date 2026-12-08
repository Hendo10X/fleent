"use client"

import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const LENGTHS = [700, 700, 700, 900, 3200]

const OUTLINE = [
  "What did each side want?",
  "Where did they split?",
  "What changed by 1850?",
]

export function OutlineScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <p className="font-sans text-body font-semibold">The 1848 revolutions</p>
      <ul className="mt-3 flex flex-col gap-2.5">
        {OUTLINE.map((question, index) => (
          <li key={question}>
            <Appear when={beat > index} className="flex items-center gap-2.5">
              <span className="size-2 rounded-full bg-purple" />
              {question}
            </Appear>
          </li>
        ))}
      </ul>
      <Appear when={beat > 3} className="mt-4">
        <div className="rounded-control bg-surface p-3 text-ink-soft">
          Who was angry, and about what?
        </div>
      </Appear>
    </Miniature>
  )
}
