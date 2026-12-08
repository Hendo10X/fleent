import type { Metadata } from "next"
import { PageTitle, Passages } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Status",
  description: "Past incidents and how to report a new one.",
}

const INCIDENTS = [
  {
    title: "Slow step breakdowns, 14 February 2026",
    body: "A queue backed up after a model update, from 14:22 to 14:48 UTC. Fully resolved.",
  },
]

export default function StatusPage() {
  return (
    <>
      <PageTitle title="Service status">
        Past incidents. If something isn&apos;t working now, write to
        support@fleent.app.
      </PageTitle>
      <Passages items={INCIDENTS} />
    </>
  )
}
