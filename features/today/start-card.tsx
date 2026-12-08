import { SESSION_MINUTES, type Session } from "@/features/plan/schedule"
import { ButtonLink } from "@/ui/button"

/** The one thing to do now, and the loudest thing on the screen. */
export function StartCard({ session }: { session: Session }) {
  const { task, title } = session
  return (
    <section className="flex h-full min-h-64 flex-col justify-between gap-8 rounded-panel bg-orange p-6 text-canvas">
      <p className="font-medium">
        {task.title === title ? "Start here" : task.title}
      </p>
      <div>
        <h2 className="max-w-lg text-section wrap-anywhere">{title}</h2>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <ButtonLink
            size="lg"
            variant="plain"
            href={`/dashboard/focus?task=${task.id}&start=1`}
          >
            Just start
          </ButtonLink>
          <p>About {SESSION_MINUTES} minutes</p>
        </div>
      </div>
    </section>
  )
}
