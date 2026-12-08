import type { Metadata } from "next"
import { PageTitle, Passages } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Careers",
  description: "Work on Fleent with a small remote team.",
}

const ROLES = [
  {
    title: "Senior Product Engineer",
    team: "Engineering",
    location: "Remote (EU/US)",
    type: "Full-time",
    href: "mailto:careers@fleent.app?subject=Senior%20Product%20Engineer",
  },
  {
    title: "Design Engineer",
    team: "Design",
    location: "Remote (EU/US)",
    type: "Full-time",
    href: "mailto:careers@fleent.app?subject=Design%20Engineer",
  },
  {
    title: "Founding ML Engineer",
    team: "AI",
    location: "Remote",
    type: "Full-time",
    href: "mailto:careers@fleent.app?subject=Founding%20ML%20Engineer",
  },
  {
    title: "Customer Researcher (ADHD focus)",
    team: "Research",
    location: "Remote",
    type: "Part-time",
    href: "mailto:careers@fleent.app?subject=Customer%20Researcher",
  },
]

const VALUES = [
  {
    title: "Slow is a feature.",
    body: "We don't ship the fastest version. We ship the version that earns trust on the third use.",
  },
  {
    title: "Default to less.",
    body: "Every new option is a tax on someone with twelve open tabs. We add things only when removing them costs more.",
  },
  {
    title: "Build for your ten-tab self.",
    body: "If a feature only works when you're focused, it's broken. We design for the version of you who can't focus right now.",
  },
]

export default function CareersPage() {
  return (
    <>
      <PageTitle title="Help people start.">
        A small team, working remotely.
      </PageTitle>
      <Passages items={VALUES} />
      <section className="mx-auto mt-24 max-w-2xl">
        <h2 className="text-title">Open roles</h2>
        <ul className="mt-6 flex flex-col gap-4">
          {ROLES.map((role) => (
            <li key={role.title}>
              <a
                href={role.href}
                className="block press rounded-card bg-surface p-6 hover:bg-surface-hover"
              >
                <h3 className="text-lead">{role.title}</h3>
                <p className="text-ink-soft">
                  {role.type}, {role.location}
                </p>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
