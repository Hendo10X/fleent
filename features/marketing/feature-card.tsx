import { Stage, type Tone } from "@/features/marketing/scenes/stage"

export function FeatureCard({
  tone,
  title,
  body,
  children,
}: {
  tone: Tone
  title: string
  body: string
  children: React.ReactNode
}) {
  return (
    <article className="rounded-panel bg-surface p-2">
      <Stage tone={tone}>{children}</Stage>
      <div className="p-4">
        <h3 className="text-lead">{title}</h3>
        <p className="mt-1 text-ink-soft">{body}</p>
      </div>
    </article>
  )
}
