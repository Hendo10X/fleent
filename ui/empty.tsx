/** Nothing here yet: what will be, shown moving, and the one way to start. */
export function Empty({
  picture,
  title,
  body,
  children,
}: {
  picture: React.ReactNode
  title: string
  body: string
  children?: React.ReactNode
}) {
  return (
    <section className="grid items-center gap-6 rounded-panel bg-surface p-4 sm:gap-10 lg:grid-cols-2">
      {picture}
      <div className="flex flex-col items-start px-2 pb-4 lg:py-4">
        <h2 className="text-title">{title}</h2>
        <p className="mt-2 max-w-sm text-ink-soft">{body}</p>
        {children && (
          <div className="mt-6 flex flex-wrap gap-2">{children}</div>
        )}
      </div>
    </section>
  )
}
