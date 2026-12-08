"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"
import { Switch } from "@base-ui/react/switch"
import { ButtonLink } from "@/ui/button"

type Billing = "monthly" | "yearly"

const PLANS: {
  name: string
  body: string
  price: Record<Billing, number>
  unit: string
  action: string
  href: string
  suggested?: true
  includes: string[]
}[] = [
  {
    name: "Free",
    body: "Enough to get one thing moving today.",
    price: { monthly: 0, yearly: 0 },
    unit: "for good",
    action: "Start free",
    href: "/signup",
    includes: [
      "Three steps a day",
      "Focus timer",
      "Notes",
      "Your week at a glance",
    ],
  },
  {
    name: "Pro",
    body: "For the semester you want to finish.",
    price: { monthly: 6, yearly: 5 },
    unit: "a month",
    action: "Try Pro",
    href: "/signup?plan=pro",
    suggested: true,
    includes: [
      "Everything in Free",
      "Every assignment, started",
      "Semester planned from a syllabus",
      "Messages on Telegram",
    ],
  },
  {
    name: "Team",
    body: "For study groups that start together.",
    price: { monthly: 12, yearly: 10 },
    unit: "a person, a month",
    action: "Start a team",
    href: "/signup?plan=team",
    includes: [
      "Everything in Pro",
      "Shared deadlines",
      "Focus sessions together",
      "One bill for everyone",
    ],
  },
]

export function Plans() {
  const [billing, setBilling] = useState<Billing>("monthly")

  return (
    <div>
      <div className="mb-8 flex items-center justify-center gap-3 font-medium">
        Monthly
        <Switch.Root
          aria-label="Pay yearly"
          checked={billing === "yearly"}
          onCheckedChange={(yearly) =>
            setBilling(yearly ? "yearly" : "monthly")
          }
          className="flex h-7 w-12 cursor-pointer items-center rounded-full bg-surface-hover p-1 transition-colors data-checked:bg-orange"
        >
          <Switch.Thumb className="size-5 rounded-full bg-canvas transition-transform data-checked:translate-x-5" />
        </Switch.Root>
        Yearly
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {PLANS.map((plan) => (
          <article
            key={plan.name}
            className="flex flex-col rounded-panel bg-surface p-6"
          >
            <h3 className="text-lead">{plan.name}</h3>
            <p className="mt-1 text-ink-soft">{plan.body}</p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="text-section font-semibold tabular-nums">
                $<Price value={plan.price[billing]} />
              </span>
              <span className="font-sub text-ink-soft">{plan.unit}</span>
            </div>
            <ButtonLink
              href={plan.href}
              size="lg"
              variant={plan.suggested ? "primary" : "plain"}
              className="mt-6"
            >
              {plan.action}
            </ButtonLink>
            <ul className="mt-8 flex flex-col gap-3 font-sub">
              {plan.includes.map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="size-2 shrink-0 rounded-full bg-orange" />
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}

function Price({ value }: { value: number }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.span
        key={value}
        className="inline-block"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
      >
        {value}
      </motion.span>
    </AnimatePresence>
  )
}
