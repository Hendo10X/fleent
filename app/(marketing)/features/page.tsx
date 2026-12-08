import type { Metadata } from "next"
import { Closing } from "@/features/marketing/closing"
import { Details } from "@/features/marketing/details"
import { PageTitle } from "@/features/marketing/parts"
import { FeatureTour } from "@/features/marketing/feature-tour"

export const metadata: Metadata = {
  title: "Features",
  description:
    "What Fleent does, why it helps when starting is hard, and what stays in your hands.",
}

export default function FeaturesPage() {
  return (
    <>
      <PageTitle title="Built for the moment before you start.">
        Everything Fleent does, why it helps, and what stays up to you.
      </PageTitle>
      <FeatureTour />
      <Details />
      <Closing />
    </>
  )
}
