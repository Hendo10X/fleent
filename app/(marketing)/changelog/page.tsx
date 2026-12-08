import type { Metadata } from "next"
import { PageTitle } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Changelog",
  description: "What changed in Fleent, and when.",
}

const RELEASES = [
  {
    date: "March 18, 2026",
    title: "Voice brain-dump and smarter calendar gaps",
    changes: [
      "Voice brain-dump on iOS and Android – speak your chaos, Fleent ranks it.",
      "Calendar gap detection now ignores all-day events automatically.",
      "Three new flip styles for creative tasks.",
      "Streak counter no longer rolls back when re-syncing across devices.",
    ],
  },
  {
    date: "February 27, 2026",
    title: "Outlook calendar and friction sort v2",
    changes: [
      "Outlook calendar integration.",
      "Friction sort weights tasks against your time-of-day energy patterns.",
      "Dragging a task between cards no longer flickers.",
    ],
  },
  {
    date: "January 30, 2026",
    title: "Gentle reminders, redesigned",
    changes: [
      "Reminders now pick a quiet moment instead of a hard time.",
      "Faster cold start on the web app.",
      "Dark mode contrast on the streaks panel.",
    ],
  },
]

export default function ChangelogPage() {
  return (
    <>
      <PageTitle title="What's new." />
      <div className="mx-auto flex max-w-2xl flex-col gap-16">
        {RELEASES.map((release) => (
          <article key={release.date}>
            <p className="text-small text-ink-soft">{release.date}</p>
            <h2 className="mt-1 text-title">{release.title}</h2>
            <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 font-sub text-ink-soft">
              {release.changes.map((change) => (
                <li key={change}>{change}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  )
}
