import type { Kind } from "@/features/tasks/model"
import type { Day } from "@/lib/day"

/** A deadline as Fleent read it, before the student has agreed to it. */
export type FoundDeadline = {
  id: string
  title: string
  kind: Kind
  dueOn: Day | null
  /** The line it came from. */
  quote: string
  /** False when the date needs a look. */
  sure: boolean
}

export type FoundCourse = { name: string; deadlines: FoundDeadline[] }

export const MAX_FILE_BYTES = 4_000_000
export const FILE_TYPES = ".pdf,.docx,.txt"
