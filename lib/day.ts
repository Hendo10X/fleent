/** A calendar day as YYYY-MM-DD. Days sort and compare as plain strings. */
export type Day = string

const MS = 86_400_000
const toDate = (day: Day) => new Date(`${day}T00:00:00Z`)

export function addDays(day: Day, count: number): Day {
  return new Date(toDate(day).getTime() + count * MS).toISOString().slice(0, 10)
}

export function daysBetween(from: Day, to: Day): number {
  return Math.round((toDate(to).getTime() - toDate(from).getTime()) / MS)
}

export function laterOf(a: Day, b: Day): Day {
  return a > b ? a : b
}

const format = (options: Intl.DateTimeFormatOptions) => {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    ...options,
  })
  return (day: Day) => formatter.format(toDate(day))
}

export const weekday = format({ weekday: "long" })
export const shortWeekday = format({ weekday: "short" })
export const dayOfMonth = format({ day: "numeric" })
export const shortDate = format({ day: "numeric", month: "short" })

/** Today, Tomorrow, Friday, 14 Oct. */
export function relativeDay(day: Day, today: Day): string {
  const away = daysBetween(today, day)
  if (away === 0) return "Today"
  if (away === 1) return "Tomorrow"
  if (away > 1 && away < 7) return weekday(day)
  return shortDate(day)
}

export function dueLabel(day: Day, today: Day): string {
  if (day < today) return `Was due ${shortDate(day)}`
  const when = relativeDay(day, today)
  return `Due ${daysBetween(today, day) < 2 ? when.toLowerCase() : when}`
}
