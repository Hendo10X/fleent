import type { Metadata } from "next"
import { PageTitle, Passages } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Fleent knows about you, and what it never does with it.",
}

const SECTIONS = [
  {
    title: "What we collect",
    body: "Account info you give us (email, name), the tasks and dumps you create, and the calendar metadata we need to find your gaps. We never read the contents of your calendar events - only the time blocks they occupy.",
  },
  {
    title: "How we use it",
    body: "Your data powers your Fleent dashboard. The AI that ranks and flips tasks runs on your account's data only. We don't profile you, we don't run ad models, and we don't share data with marketing platforms.",
  },
  {
    title: "What we never do",
    body: "We do not sell your data. We do not use it to train shared AI models. We do not share it with third parties for advertising. Period.",
  },
  {
    title: "Where it lives",
    body: "Your data is stored in encrypted databases in the EU and US. We use industry-standard encryption in transit (TLS 1.3) and at rest (AES-256).",
  },
  {
    title: "Your rights",
    body: "You can export everything from Settings → Data. You can delete your account and all associated data with one click; deletion completes within 30 days. Under GDPR and CCPA you have the right to access, correction, deletion, portability, and to object to processing.",
  },
  {
    title: "Cookies & analytics",
    body: "We use a single first-party analytics cookie to understand product usage. We do not use third-party trackers, pixels, or session recorders. You can opt out from Settings → Privacy.",
  },
  {
    title: "Children",
    body: "Fleent is not intended for use by anyone under 16. We do not knowingly collect data from children.",
  },
  {
    title: "Changes to this policy",
    body: "We'll email you if we change anything material. The current version is dated April 2026.",
  },
  {
    title: "Contact",
    body: "Questions? privacy@fleent.app - answered by a human, usually within one working day.",
  },
]

export default function PrivacyPage() {
  return (
    <>
      <PageTitle title="What we know about you.">
        Your tasks, your data, your account. We don&apos;t sell it, share it, or
        use it to train shared models. Last updated April 2026.
      </PageTitle>
      <Passages items={SECTIONS} />
    </>
  )
}
