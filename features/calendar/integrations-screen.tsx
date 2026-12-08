"use client"

import { Calendar03Icon, TelegramIcon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { Icon, type IconShape } from "@/ui/icon"
import { Screen } from "@/ui/screen"

export function IntegrationsScreen({ deadlines }: { deadlines: number }) {
  return (
    <Screen title="Integrations">
      <div className="grid gap-3 sm:grid-cols-2">
        <Integration
          icon={Calendar03Icon}
          title="Your calendar"
          body="Take your deadlines to Google, Apple or Outlook."
        >
          {deadlines > 0 ? (
            <a
              href="/dashboard/deadlines.ics"
              download
              onClick={() =>
                toast.success("Open the file to add it to your calendar")
              }
              className="inline-flex h-9 press items-center rounded-control bg-orange px-3 text-small font-medium text-canvas hover:bg-orange-hover pointer-coarse:h-11"
            >
              Download deadlines
            </a>
          ) : (
            <p className="text-small font-medium">
              Add something with a due date first.
            </p>
          )}
        </Integration>
        <Integration
          icon={TelegramIcon}
          title="Telegram"
          body="Your three steps each morning, answered with one word."
        >
          <p className="text-small font-medium">Coming soon</p>
        </Integration>
      </div>
    </Screen>
  )
}

function Integration({
  icon,
  title,
  body,
  children,
}: {
  icon: IconShape
  title: string
  body: string
  children: React.ReactNode
}) {
  return (
    <section className="flex min-h-52 flex-col items-start rounded-panel bg-surface p-6">
      <Icon of={icon} className="size-7" />
      <h2 className="mt-4 text-lead">{title}</h2>
      <p className="text-ink-soft">{body}</p>
      <div className="mt-auto pt-6">{children}</div>
    </section>
  )
}
