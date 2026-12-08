import { requireUser } from "@/features/account/session"
import { FirstTask } from "@/features/tasks/first-task"

export default async function OnboardingPage() {
  const user = await requireUser()
  return <FirstTask name={user.name} />
}
