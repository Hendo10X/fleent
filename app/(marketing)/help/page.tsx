import type { Metadata } from "next"
import { PageTitle } from "@/features/marketing/parts"
import { Questions } from "@/features/marketing/questions"

export const metadata: Metadata = {
  title: "Help",
  description: "Answers to common questions about Fleent.",
}

export default function HelpPage() {
  return (
    <>
      <PageTitle title="Help">
        Can&apos;t find it here? Write to{" "}
        <a
          href="mailto:support@fleent.app"
          className="text-ink underline underline-offset-4"
        >
          support@fleent.app
        </a>
      </PageTitle>
      <Questions />
    </>
  )
}
