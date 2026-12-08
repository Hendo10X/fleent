import { Sidebar, TabBar, TopBar } from "@/features/shell/app-nav"

/** Navigation on grey, the work on a white sheet. */
export function AppShell({
  user,
  children,
}: {
  user: { name: string; image: string | null }
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-svh md:bg-surface">
      <Sidebar user={user} />
      <div className="min-w-0 flex-1 md:m-2 md:ml-0 md:rounded-panel md:bg-canvas">
        <TopBar user={user} />
        {children}
      </div>
      <TabBar />
    </div>
  )
}
