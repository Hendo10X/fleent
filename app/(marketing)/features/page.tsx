import type { Metadata } from "next"
import { Closing } from "@/features/marketing/closing"
import { Details } from "@/features/marketing/details"
import { FeatureTour } from "@/features/marketing/feature-tour"

export const metadata: Metadata = {
  title: "Features",
  description:
    "What Fleent does, why it helps when starting is hard, and what stays in your hands.",
}

export default function FeaturesPage() {
  return (
    <>
      <header className="mx-auto mb-10 flex max-w-2xl flex-col gap-4 text-center">
        <h1 className="text-section sm:text-display">
          Built for the moment before you start.
        </h1>
        <p className="mx-auto max-w-lg text-lead text-ink-soft">
          Everything Fleent does, why it helps, and what stays up to you.
        </p>
      </header>
      <FeatureTour />
      <Details />
      <Closing />
    </>
  )
}
