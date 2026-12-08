import { clsx } from "clsx"

/**
 * The frame every app screen sits in. Titles line up from screen to screen;
 * only an overview uses the full width.
 */
export function Screen({
  title,
  wide = false,
  children,
}: {
  title: string
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 pt-4 pb-28 sm:px-6 md:px-10 md:py-12">
      <h1 className="text-title">{title}</h1>
      <div className={clsx("mt-8 flex flex-col gap-8", !wide && "max-w-xl")}>
        {children}
      </div>
    </main>
  )
}
