import type { Metadata } from "next"
import { Check } from "@phosphor-icons/react/ssr"
import { Closing } from "@/features/marketing/closing"
import { PageTitle, SectionTitle } from "@/features/marketing/parts"
import { Plans } from "@/features/marketing/plans"
import { Questions } from "@/features/marketing/questions"

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Start free. Upgrade when you want Fleent to do more of the starting.",
}

/** The cheapest plan each thing comes with decides which columns are ticked. */
const PLAN_NAMES = ["Free", "Pro", "Team"] as const
const COMPARISON: { feature: string; from: (typeof PLAN_NAMES)[number] }[] = [
  { feature: "Three steps a day", from: "Free" },
  { feature: "Focus timer that keeps your place", from: "Free" },
  { feature: "Notes", from: "Free" },
  { feature: "Your week at a glance", from: "Free" },
  { feature: "Assignments opened with a head start", from: "Pro" },
  { feature: "Semester planned from a syllabus", from: "Pro" },
  { feature: "Messages on Telegram", from: "Pro" },
  { feature: "Shared deadlines", from: "Team" },
  { feature: "Focus sessions together", from: "Team" },
]

export default function PricingPage() {
  return (
    <>
      <PageTitle title="Priced for students.">
        Start free. Upgrade when you want Fleent to do more of the starting.
      </PageTitle>
      <Plans />

      <section className="mt-20 sm:mt-32">
        <SectionTitle title="Compare plans" />
        <table className="w-full text-left">
          <thead>
            <tr>
              <th className="pb-3 font-normal">
                <span className="sr-only">Feature</span>
              </th>
              {PLAN_NAMES.map((name) => (
                <th
                  key={name}
                  scope="col"
                  className="w-14 pb-3 text-center font-semibold sm:w-32"
                >
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARISON.map(({ feature, from }) => (
              <tr key={feature} className="odd:bg-surface">
                <th
                  scope="row"
                  className="rounded-l-control px-4 py-3 font-sub font-normal"
                >
                  {feature}
                </th>
                {PLAN_NAMES.map((name, index) => (
                  <td key={name} className="last:rounded-r-control">
                    {index >= PLAN_NAMES.indexOf(from) && (
                      <Check
                        weight="bold"
                        aria-label="Included"
                        className="mx-auto size-5 text-orange"
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <Questions />
      <Closing />
    </>
  )
}
