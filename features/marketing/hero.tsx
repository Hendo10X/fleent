import { PageTitle } from "@/features/marketing/parts"
import { DashboardScene } from "@/features/marketing/scenes/dashboard-scene"
import { ButtonLink } from "@/ui/button"

const HEADLINE = "The hardest part, already done."

export function Hero() {
  return (
    <section>
      <PageTitle
        title={HEADLINE.split(" ").map((word, index) => (
          <span key={word}>
            <span
              className="inline-block arrive"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              {word}
            </span>{" "}
          </span>
        ))}
      >
        Upload your syllabus. Fleent plans the work and starts it. You keep
        going.
      </PageTitle>
      <div className="-mt-4 flex justify-center gap-2 sm:-mt-7">
        <ButtonLink href="/signup" size="lg">
          Get started
        </ButtonLink>
        <ButtonLink href="/features" size="lg" variant="quiet">
          See how it works
        </ButtonLink>
      </div>
      <div className="mt-10 sm:mt-16">
        <DashboardScene />
      </div>
    </section>
  )
}
