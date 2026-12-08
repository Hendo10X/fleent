"use client"

import { Appear, Miniature } from "@/features/marketing/scenes/stage"
import { useBeats } from "@/features/marketing/scenes/use-beats"
import { CheckMark } from "@/ui/check"

const LENGTHS = [900, 600, 600, 900, 700, 2800]

const STEPS = ["Open the rubric", "Pick one cause", "One messy sentence"]

export function StepsScene() {
  const { ref, beat } = useBeats(LENGTHS)
  return (
    <Miniature ref={ref}>
      <p className="font-sans text-body font-semibold">
        Write the history essay
      </p>
      <ul className="mt-4 flex flex-col gap-3">
        {STEPS.map((step, index) => (
          <li key={step}>
            <Appear when={beat > index} className="flex items-center gap-3">
              <CheckMark checked={beat > index + 3} />
              {step}
            </Appear>
          </li>
        ))}
      </ul>
    </Miniature>
  )
}
