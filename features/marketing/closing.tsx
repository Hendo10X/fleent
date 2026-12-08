import { ButtonLink } from "@/ui/button"

export function Closing() {
  return (
    <section className="mt-32 flex flex-col items-center gap-6 py-16 text-center">
      <h2 className="max-w-lg text-section sm:text-display">
        You just keep going.
      </h2>
      <p className="max-w-sm text-lead text-ink-soft">
        Bring the assignment you&apos;ve been avoiding.
      </p>
      <ButtonLink href="/signup" size="lg">
        Get started
      </ButtonLink>
    </section>
  )
}
