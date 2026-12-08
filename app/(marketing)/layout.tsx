import { SiteFooter } from "@/features/marketing/site-footer"
import { SiteNav } from "@/features/marketing/site-nav"

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="bg-orange">
      <div className="min-h-svh rounded-b-panel bg-canvas pb-16 sm:pb-24">
        <SiteNav />
        <main className="mx-auto w-full max-w-5xl px-4 pt-28 sm:px-6 sm:pt-40">
          {children}
        </main>
      </div>
      <SiteFooter />
    </div>
  )
}
