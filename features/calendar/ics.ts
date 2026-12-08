import type { Task } from "@/features/tasks/model"
import { addDays } from "@/lib/day"

const escape = (text: string) =>
  text.replace(/[\\;,]/g, "\\$&").replace(/\r?\n/g, "\\n")

/** Open deadlines as a calendar file any calendar can import. */
export function toCalendar(tasks: Task[], now: Date): string {
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, "")
  const events = tasks.flatMap(({ id, title, course, dueOn, done }) =>
    done || dueOn === null
      ? []
      : [
          "BEGIN:VEVENT",
          `UID:${id}@fleent`,
          `DTSTAMP:${stamp}`,
          `DTSTART;VALUE=DATE:${dueOn.replaceAll("-", "")}`,
          `DTEND;VALUE=DATE:${addDays(dueOn, 1).replaceAll("-", "")}`,
          `SUMMARY:${escape(course ? `${title} (${course.name})` : title)}`,
          "END:VEVENT",
        ]
  )
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Fleent//Deadlines//EN",
    ...events,
    "END:VCALENDAR",
    "",
  ].join("\r\n")
}
