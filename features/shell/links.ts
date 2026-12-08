import {
  BookOpen01Icon,
  Calendar03Icon,
  ChartColumnIcon,
  Home01Icon,
  Note01Icon,
  PlugSocketIcon,
  Timer01Icon,
} from "@hugeicons/core-free-icons"
import type { IconShape } from "@/ui/icon"

export type NavLink = { label: string; href: string; icon: IconShape }

/** Has the student's own courses nested under it. */
export const COURSES: NavLink = {
  label: "Courses",
  href: "/dashboard/courses",
  icon: BookOpen01Icon,
}

export const LINKS: NavLink[] = [
  { label: "Today", href: "/dashboard", icon: Home01Icon },
  { label: "Plan", href: "/dashboard/plan", icon: Calendar03Icon },
  COURSES,
  { label: "Focus", href: "/dashboard/focus", icon: Timer01Icon },
  { label: "Notes", href: "/dashboard/notes", icon: Note01Icon },
  { label: "This week", href: "/dashboard/digest", icon: ChartColumnIcon },
  {
    label: "Integrations",
    href: "/dashboard/integrations",
    icon: PlugSocketIcon,
  },
]
