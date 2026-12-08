import type { Metadata } from "next"
import { PageTitle } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Contact",
  description: "A person reads every message.",
}

const INBOXES = [
  { title: "Anything at all", address: "hello@fleent.app" },
  { title: "Help with your account", address: "support@fleent.app" },
  { title: "Press", address: "press@fleent.app" },
]

export default function ContactPage() {
  return (
    <>
      <PageTitle title="Write to us.">
        A person reads every message and answers within one working day.
      </PageTitle>
      <ul className="mx-auto flex max-w-2xl flex-col gap-4">
        {INBOXES.map(({ title, address }) => (
          <li key={address}>
            <a
              href={`mailto:${address}`}
              className="block press rounded-card bg-surface p-6 hover:bg-surface-hover"
            >
              <h2 className="text-lead">{title}</h2>
              <p className="text-ink-soft">{address}</p>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
