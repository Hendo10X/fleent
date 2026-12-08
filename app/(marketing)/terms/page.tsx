import type { Metadata } from "next"
import { PageTitle, Passages } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Terms",
  description: "The terms for using Fleent.",
}

const SECTIONS = [
  {
    title: "Using Fleent",
    body: "You can use Fleent if you are at least 16 and able to agree to these terms. You are responsible for keeping your account information accurate and for protecting access to your account.",
  },
  {
    title: "Your content",
    body: "The tasks, notes, dumps, and calendar connections you add to Fleent remain yours. You give us permission to process that content only so we can provide, secure, and improve the service for your account.",
  },
  {
    title: "Subscriptions",
    body: "Paid plans renew monthly or annually, depending on the option you choose. You can cancel from account settings at any time, and access to paid features continues until the end of the current billing period.",
  },
  {
    title: "Acceptable use",
    body: "Do not misuse Fleent, interfere with the service, attempt to access someone else's account, upload malicious content, or use the product in a way that violates applicable law.",
  },
  {
    title: "AI features",
    body: "Fleent uses AI to rank task friction and suggest smaller starting actions. The suggestions are assistive and may be imperfect, so use your own judgment before acting on anything important, sensitive, legal, medical, or financial.",
  },
  {
    title: "Availability",
    body: "We work hard to keep Fleent reliable, but we cannot promise uninterrupted availability. Planned maintenance and incidents are posted on the status page when they affect normal use.",
  },
  {
    title: "Changes",
    body: "We may update these terms as Fleent changes. If a change materially affects your rights or obligations, we will notify you by email or in-product notice before it takes effect.",
  },
  {
    title: "Contact",
    body: "Questions about these terms can be sent to legal@fleent.app. We try to answer plain-language questions plainly.",
  },
]

export default function TermsPage() {
  return (
    <>
      <PageTitle title="The agreement, in plain words.">
        How Fleent works, what you can expect from us, and what we ask from you.
        Last updated April 2026.
      </PageTitle>
      <Passages items={SECTIONS} />
    </>
  )
}
