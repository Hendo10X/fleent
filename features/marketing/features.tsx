import { FeatureCard } from "@/features/marketing/feature-card"
import { SectionTitle } from "@/features/marketing/parts"
import { OutlineScene } from "@/features/marketing/scenes/outline-scene"
import { ReplanScene } from "@/features/marketing/scenes/replan-scene"
import { ButtonLink } from "@/ui/button"
import { SyllabusScene } from "@/features/marketing/scenes/syllabus-scene"

export function Features() {
  return (
    <section className="mt-20 sm:mt-32">
      <SectionTitle title="The getting started, done for you.">
        There&apos;s always something small to pick up, however stuck you feel.
      </SectionTitle>
      <div className="grid gap-4 md:grid-cols-3">
        <FeatureCard
          tone="purple"
          title="Open to a head start"
          body="Each assignment begins with questions from your rubric, never a blank page."
        >
          <OutlineScene />
        </FeatureCard>
        <FeatureCard
          tone="orange"
          title="Upload once"
          body="Drop in a syllabus. Every deadline comes out, dated and in order."
        >
          <SyllabusScene />
        </FeatureCard>
        <FeatureCard
          tone="yellow"
          title="Miss a day, keep going"
          body="Fleent moves the work to a day that fits. No red, no guilt."
        >
          <ReplanScene />
        </FeatureCard>
      </div>
      <div className="mt-8 flex justify-center">
        <ButtonLink href="/features" size="lg" variant="quiet">
          See every feature
        </ButtonLink>
      </div>
    </section>
  )
}
