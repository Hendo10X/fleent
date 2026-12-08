import { WeekScene } from "@/features/scenes/week-scene"
import { Stage } from "@/features/scenes/stage"
import type { Digest } from "@/features/digest/queries"
import { ButtonLink } from "@/ui/button"
import { CheckMark } from "@/ui/check"
import { Empty } from "@/ui/empty"
import { Screen } from "@/ui/screen"

export function DigestScreen({ digest }: { digest: Digest }) {
  const { finished, open } = digest
  if (finished.length === 0) {
    return (
      <Screen title="This week">
        <Empty
          picture={
            <Stage tone="green">
              <WeekScene />
            </Stage>
          }
          title="A fresh week"
          body="What you finish shows up here. One small step is enough to start."
        >
          <ButtonLink href="/dashboard" size="lg">
            Go to today
          </ButtonLink>
        </Empty>
      </Screen>
    )
  }
  return (
    <Screen title="This week">
      <div className="grid gap-3 sm:grid-cols-2">
        <Figure value={finished.length} label="finished" />
        <Figure value={open} label="still to do" />
      </div>
      <section>
        <h2 className="mb-2 text-lead">What you finished</h2>
        <ul className="grid gap-x-8 sm:grid-cols-2">
          {finished.map((task) => (
            <li key={task.id} className="flex min-h-12 items-center gap-3">
              <CheckMark checked />
              <span className="min-w-0 wrap-anywhere">{task.title}</span>
            </li>
          ))}
        </ul>
      </section>
    </Screen>
  )
}

function Figure({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-panel bg-surface p-6">
      <span className="text-section font-semibold tabular-nums">{value}</span>
      <p>{label}</p>
    </div>
  )
}
