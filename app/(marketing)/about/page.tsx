import type { Metadata } from "next"
import { Closing } from "@/features/marketing/closing"
import { PageTitle, Passages } from "@/features/marketing/parts"

export const metadata: Metadata = { title: "About" }

const STORY = [
  {
    title: "It was never about ability",
    body: "Students with ADHD rarely fail because they can't do the work. Deadlines pile up unnoticed, planning takes energy that isn't always there, and a blank page makes everything freeze.",
  },
  {
    title: "Planners stop too early",
    body: "Most study apps tell you what to do, then leave you alone at the hardest moment. Fleent picks up there. When you open an assignment, the first step is already waiting.",
  },
  {
    title: "Fleent acts, you approve",
    body: "Every feature has to remove a decision or a blank page. If it only adds another screen, we don't build it.",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageTitle title="Starting is the hard part.">
        Fleent is a study companion for students with ADHD.
      </PageTitle>
      <Passages items={STORY} />
      <Closing />
    </>
  )
}
