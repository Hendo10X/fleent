import { requireUser } from "@/features/account/session"
import { toCalendar } from "@/features/calendar/ics"
import { listTasks } from "@/features/tasks/queries"

export async function GET() {
  const user = await requireUser()
  return new Response(toCalendar(await listTasks(user.id), new Date()), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="fleent-deadlines.ics"',
      "Cache-Control": "private, no-store",
    },
  })
}
