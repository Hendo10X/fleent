import Link from "next/link"
import {
  CalendarCheck,
  CaretRight,
  CheckCircle,
  Circle,
  Footprints,
  NotePencil,
  Timer,
  type Icon,
} from "@phosphor-icons/react"
import { clsx } from "clsx"
import type { Task } from "@/features/tasks/model"

/** The day as one bar and three numbers. */
export function Overview({ tasks }: { tasks: Task[] }) {
  const done = tasks.filter((task) => task.done).length
  const open = tasks.filter((task) => !task.done)
  const steps = open
    .flatMap((task) => task.steps)
    .filter((step) => !step.done).length

  return (
    <section aria-label="Overview" className="flex flex-col gap-4">
      <div
        aria-hidden
        className="h-2 overflow-hidden rounded-full bg-surface-hover"
      >
        <div
          className="h-full rounded-full bg-green transition-[width] duration-350"
          style={{ width: `${(done / Math.max(tasks.length, 1)) * 100}%` }}
        />
      </div>
      <dl className="grid grid-cols-3 gap-2 sm:gap-4">
        <Figure icon={Circle} label="To do" value={open.length} />
        <Figure icon={Footprints} label="Small steps" value={steps} />
        <Figure icon={CheckCircle} label="Done" value={done} />
      </dl>
    </section>
  )
}

function Figure({
  icon: Icon,
  label,
  value,
}: {
  icon: Icon
  label: string
  value: number
}) {
  return (
    <div className="flex flex-col gap-1 rounded-card bg-surface p-4">
      <dt className="flex items-center gap-2 font-sub text-small text-ink-soft">
        <Icon className="size-5 shrink-0 max-sm:hidden" />
        {label}
      </dt>
      <dd className="text-title font-semibold tabular-nums">{value}</dd>
    </div>
  )
}

const SHORTCUTS: {
  title: string
  body: string
  href: string
  icon: Icon
  tone: string
}[] = [
  {
    title: "Focus",
    body: "Start a timer",
    href: "/dashboard/focus",
    icon: Timer,
    tone: "text-orange",
  },
  {
    title: "Notes",
    body: "Get it out of your head",
    href: "/dashboard/notes",
    icon: NotePencil,
    tone: "text-purple",
  },
  {
    title: "This week",
    body: "See what you finished",
    href: "/dashboard/digest",
    icon: CalendarCheck,
    tone: "text-red",
  },
]

export function Shortcuts() {
  return (
    <section className="max-md:hidden">
      <h2 className="mb-2 text-lead">Quick actions</h2>
      <ul className="-mx-3">
        {SHORTCUTS.map(({ title, body, href, icon: Icon, tone }) => (
          <li key={href}>
            <Link
              href={href}
              className="flex press items-center gap-3 rounded-control p-3 hover:bg-surface"
            >
              <Icon weight="fill" className={clsx("size-6 shrink-0", tone)} />
              <span className="flex-1">
                <span className="block font-medium">{title}</span>
                <span className="block font-sub text-small text-ink-soft">
                  {body}
                </span>
              </span>
              <CaretRight className="size-4 text-ink-soft" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
