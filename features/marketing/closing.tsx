import { ButtonLink } from "@/ui/button"

export function Closing() {
  return (
    <section className="mt-20 flex flex-col items-center gap-4 rounded-panel bg-purple px-6 py-16 text-center text-canvas sm:mt-32 sm:gap-6 sm:py-28">
      <h2 className="max-w-lg text-display">You just keep going.</h2>
      <p className="max-w-sm text-lead text-balance">
        Bring the assignment you&apos;ve been avoiding. Leave with it already
        begun.
      </p>
      <ButtonLink href="/signup" size="lg" variant="plain" className="mt-2">
        Get started
      </ButtonLink>
    </section>
  )
}
