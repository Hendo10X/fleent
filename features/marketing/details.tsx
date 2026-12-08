import {
  BellSlash,
  BookmarkSimple,
  CalendarCheck,
  LockSimple,
  NotePencil,
  Trash,
} from "@phosphor-icons/react/ssr"
import { SectionTitle } from "@/features/marketing/parts"

const DETAILS = [
  {
    icon: BookmarkSimple,
    title: "Keeps your place",
    body: "Stop mid-sentence. Fleent asks where you were and reminds you later.",
  },
  {
    icon: CalendarCheck,
    title: "You confirm the dates",
    body: "Each one sits next to the line of the syllabus it came from.",
  },
  {
    icon: NotePencil,
    title: "Room for stray thoughts",
    body: "Drop them in notes and get back to what you were doing.",
  },
  {
    icon: BellSlash,
    title: "Quiet hours",
    body: "Pick when Fleent stays silent. Lectures, sleep, Saturdays.",
  },
  {
    icon: LockSimple,
    title: "Private by default",
    body: "Your coursework is never used to train AI.",
  },
  {
    icon: Trash,
    title: "Leave any time",
    body: "Delete everything from Settings. No email to support.",
  },
]

export function Details() {
  return (
    <section className="mt-20 sm:mt-32">
      <SectionTitle title="The small things, too." />
      <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-3">
        {DETAILS.map(({ icon: Icon, title, body }) => (
          <li key={title}>
            <Icon weight="fill" className="size-7 text-orange" />
            <h3 className="mt-3 text-lead">{title}</h3>
            <p className="mt-1 text-ink-soft">{body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
