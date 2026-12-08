"use client"

import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"

const LENGTHS = [600, 1000, 1000, 1000, 3000]

const THOUGHTS = [
  "Call mum back",
  "Is the gym open Sunday?",
  "Essay idea: bread prices",
]

export function NotesScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <p className="font-sans text-body font-semibold">Not now</p>
      <div className="mt-3 flex flex-col gap-2">
        {THOUGHTS.map((thought, index) => (
          <Appear key={thought} when={beat > index}>
            <div className="rounded-control bg-surface p-3">{thought}</div>
          </Appear>
        ))}
      </div>
      <Appear when={beat > 3} className="mt-4 text-ink-soft">
        Kept. Back to the essay.
      </Appear>
    </Miniature>
  )
}
