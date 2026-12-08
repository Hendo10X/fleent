import { DashboardScene } from "@/features/marketing/scenes/dashboard-scene"
import { ButtonLink } from "@/ui/button"

const HEADLINE = "The hardest part, already done."

export function Hero() {
  return (
    <section className="flex flex-col items-center gap-6 text-center">
      <h1 className="max-w-2xl text-section sm:text-display">
        {HEADLINE.split(" ").map((word, index) => (
          <span key={word}>
            <span
              className="inline-block arrive"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {word}
            </span>{" "}
          </span>
        ))}
      </h1>
      <p className="max-w-lg text-lead text-ink-soft">
        Upload your syllabus. Fleent plans the semester and starts the work. You
        just keep going.
      </p>
      <div className="flex gap-2">
        <ButtonLink href="/signup" size="lg">
          Get started
        </ButtonLink>
        <ButtonLink href="/features" size="lg" variant="quiet">
          See how it works
        </ButtonLink>
      </div>
      <div className="mt-10 w-full">
        <DashboardScene />
      </div>
    </section>
  )
}
