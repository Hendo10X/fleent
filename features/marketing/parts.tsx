/** The pieces every page outside the app is built from. */

/**
 * A heading over its line of support, centered on each other. The support is
 * balanced into even lines, so keep it under 80 characters: two lines, always.
 */
function Heading({
  as: Level,
  title,
  children,
}: {
  as: "h1" | "h2"
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center sm:gap-5">
      <Level className={Level === "h1" ? "text-display" : "text-section"}>
        {title}
      </Level>
      {children && (
        <p className="max-w-sm text-lead text-balance text-ink-soft">
          {children}
        </p>
      )}
    </div>
  )
}

/** Opens a page. */
export function PageTitle(props: {
  title: React.ReactNode
  children?: React.ReactNode
}) {
  return (
    <header className="mb-10 sm:mb-14">
      <Heading as="h1" {...props} />
    </header>
  )
}

/** Opens a section. */
export function SectionTitle(props: {
  title: string
  children?: React.ReactNode
}) {
  return (
    <header className="mb-8 sm:mb-12">
      <Heading as="h2" {...props} />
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
