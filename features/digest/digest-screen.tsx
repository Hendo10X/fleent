import type { Digest } from "@/features/digest/queries"
import { ButtonLink } from "@/ui/button"
import { CheckMark } from "@/ui/check"
import { Screen } from "@/ui/screen"

export function DigestScreen({ digest }: { digest: Digest }) {
  const { finished, open } = digest
  return (
    <Screen title="This week">
      <div className="grid grid-cols-2 gap-4">
        <Figure value={finished.length} label="finished" />
        <Figure value={open} label="still to do" />
      </div>

      {finished.length > 0 ? (
        <section>
          <h2 className="mb-2 text-lead">What you finished</h2>
          <ul>
            {finished.map((task) => (
              <li key={task.id} className="flex min-h-12 items-center gap-3">
                <CheckMark checked />
                <span className="min-w-0 wrap-anywhere">{task.title}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <div className="flex flex-col items-start gap-4">
          <p className="text-ink-soft">
            Nothing finished yet this week. One small step changes that.
          </p>
          <ButtonLink href="/dashboard" size="lg">
            Go to today
          </ButtonLink>
        </div>
      )}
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
