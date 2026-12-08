import { requireUser } from "@/features/account/session"
import { AppShell } from "@/features/shell/app-shell"

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <AppShell user={await requireUser()}>{children}</AppShell>
}
