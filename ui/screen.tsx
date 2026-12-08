import { clsx } from "clsx"

/**
 * The frame every app screen sits in: its name on the left, what you can do
 * here on the right.
 */
export function Screen({
  title,
  actions,
  narrow = false,
  children,
}: {
  title: string
  actions?: React.ReactNode
  /** For reading and forms. */
  narrow?: boolean
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pt-2 pb-16 sm:px-6 md:px-10 md:pt-8 md:pb-16">
      <header className="flex min-h-11 items-center justify-between gap-4">
        <h1 className="min-w-0 text-title wrap-anywhere">{title}</h1>
        {actions && (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        )}
      </header>
      <div className={clsx("mt-6 flex flex-col gap-8", narrow && "max-w-xl")}>
        {children}
      </div>
    </main>
  )
}
