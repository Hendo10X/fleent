import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "@phosphor-icons/react/ssr"
import { Closing } from "@/features/marketing/closing"
import { PageTitle, SectionTitle } from "@/features/marketing/parts"
import { BlankPageScene } from "@/features/marketing/scenes/blank-page-scene"
import { Stage } from "@/features/marketing/scenes/stage"
import { TabsScene } from "@/features/marketing/scenes/tabs-scene"
import { Statement } from "@/features/marketing/statement"

export const metadata: Metadata = {
  title: "About",
  description: "Why we're building a study companion for students with ADHD.",
}

const PROBLEMS = [
  {
    title: "It was never about ability",
    body: "Deadlines pile up unnoticed, planning takes energy that isn't always there, and a blank page makes everything freeze.",
  },
  {
    title: "Planners stop too early",
    body: "Most study apps tell you what to do, then leave you alone at the hardest moment. Fleent picks up right there.",
  },
]

const PRINCIPLES = [
  {
    title: "Take a decision away",
    body: "Every feature has to remove a choice or a blank page. If it only adds a screen, we don't build it.",
  },
  {
    title: "Fleent acts, you approve",
    body: "It does the setting up. The dates, the steps and every word you hand in are still your call.",
  },
  {
    title: "Never make it worse",
    body: "No streaks to break, no red badges, no guilt. Coming back after a bad week should feel easy.",
  },
]

const DOORS = [
  {
    title: "Work with us",
    body: "We're a small remote team.",
    href: "/careers",
  },
  {
    title: "Talk to us",
    body: "A person reads every message.",
    href: "/contact",
  },
]

export default function AboutPage() {
  return (
    <>
      <PageTitle title="Starting is the hard part.">
        So we&apos;re building a study companion that does that part with you.
      </PageTitle>
      <Stage tone="yellow" className="h-80 sm:h-112">
        <BlankPageScene />
      </Stage>

      <section className="my-24 sm:my-40">
        <Statement>
          {
            "Students with ADHD rarely fall behind because they can't do the work. They fall behind because nobody helps them begin."
          }
        </Statement>
      </section>

      <section className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div className="md:order-last">
          <Stage tone="purple" className="h-72 md:h-112">
            <TabsScene />
          </Stage>
        </div>
        <div>
          <h2 className="text-section">Made for your ten-tab self.</h2>
          <div className="mt-6 flex flex-col gap-6 sm:mt-8">
            {PROBLEMS.map(({ title, body }) => (
              <div key={title}>
                <h3 className="text-lead">{title}</h3>
                <p className="mt-1 text-ink-soft">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-20 sm:mt-32">
        <SectionTitle title="How we decide.">
          Three rules settle most arguments about what goes into Fleent.
        </SectionTitle>
        <div className="grid gap-4 md:grid-cols-3">
          {PRINCIPLES.map(({ title, body }) => (
            <article key={title} className="rounded-panel bg-surface p-6">
              <h3 className="text-lead">{title}</h3>
              <p className="mt-2 text-ink-soft">{body}</p>
            </article>
          ))}
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {DOORS.map(({ title, body, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex press items-center justify-between gap-4 rounded-panel bg-surface p-6 hover:bg-surface-hover"
            >
              <span>
                <span className="block text-lead font-semibold">{title}</span>
                <span className="block font-sub text-ink-soft">{body}</span>
              </span>
              <ArrowRight
                weight="bold"
                className="size-5 text-orange transition-transform group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </section>
      <Closing />
    </>
  )
}
