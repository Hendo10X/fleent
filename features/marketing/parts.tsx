/** The pieces every page outside the app is built from. */

export function PageTitle({
  title,
  children,
}: {
  title: string
  children?: React.ReactNode
}) {
  return (
    <header className="mx-auto mb-16 flex max-w-2xl flex-col gap-4">
      <h1 className="text-section sm:text-display">{title}</h1>
      {children && <p className="text-lead text-ink-soft">{children}</p>}
    </header>
  )
}

/** A reading column of titled paragraphs. */
export function Passages({
  items,
}: {
  items: { title: string; body: string }[]
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-12">
      {items.map((item) => (
        <section key={item.title}>
          <h2 className="text-lead">{item.title}</h2>
          <p className="mt-2 text-ink-soft">{item.body}</p>
        </section>
      ))}
    </div>
  )
}

/** Opens a section of the home page. */
export function SectionTitle({
  title,
  children,
}: {
  title: string
  children?: React.ReactNode
}) {
  return (
    <header className="mx-auto mb-12 flex max-w-lg flex-col gap-4 text-center">
      <h2 className="text-section">{title}</h2>
      {children && <p className="text-lead text-ink-soft">{children}</p>}
    </header>
  )
}
