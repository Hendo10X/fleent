import { Boundary } from "@/features/marketing/boundary"
import { Closing } from "@/features/marketing/closing"
import { Day } from "@/features/marketing/day"
import { Features } from "@/features/marketing/features"
import { Hero } from "@/features/marketing/hero"
import { SectionTitle } from "@/features/marketing/parts"
import { Plans } from "@/features/marketing/plans"
import { Questions } from "@/features/marketing/questions"

export default function HomePage() {
  return (
    <>
      <Hero />
      <Features />
      <Day />
      <Boundary />
      <section className="mt-20 sm:mt-32">
        <SectionTitle title="Priced for students.">
          Start free. Upgrade when you want Fleent to do more of the starting.
        </SectionTitle>
        <Plans />
      </section>
      <Questions />
      <Closing />
    </>
  )
}
