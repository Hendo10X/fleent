import { RefusalScene } from "@/features/marketing/scenes/chat-scene"
import { Stage } from "@/features/marketing/scenes/stage"

const TRUTHS = [
  {
    title: "Questions, never answers",
    body: "Outlines, checklists and practice problems. The sentences are yours.",
  },
  {
    title: "Nothing to keep up",
    body: "No streaks, points or scores to lose. You can disappear for a week.",
  },
  {
    title: "Quiet by default",
    body: "Three messages a day at most, and none in your quiet hours.",
  },
]

export function Boundary() {
  return (
    <section className="mt-20 grid items-center gap-8 sm:mt-32 md:grid-cols-2 md:gap-16">
      <Stage tone="orange" className="h-76 md:h-112">
        <RefusalScene />
      </Stage>
      <div>
        <h2 className="text-section">It never writes your work for you.</h2>
        <div className="mt-8 flex flex-col gap-6">
          {TRUTHS.map(({ title, body }) => (
            <div key={title}>
              <h3 className="text-lead">{title}</h3>
              <p className="mt-1 text-ink-soft">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
