import Link from "next/link"
import { clsx } from "clsx"
import { Spinner } from "@/ui/spinner"

type Look = {
  /** primary: the next step. dark: the next step inside another one. */
  variant?: "primary" | "dark" | "quiet" | "plain" | "danger"
  size?: "md" | "lg"
}

const VARIANTS = {
  primary: "bg-orange text-canvas hover:bg-orange-hover",
  dark: "bg-ink text-canvas",
  quiet: "bg-surface text-ink hover:bg-surface-hover",
  /** quiet, for use on a grey surface */
  plain: "bg-canvas text-ink hover:bg-surface-hover",
  danger: "bg-red text-canvas",
}

const SIZES = {
  md: "h-9 px-3 text-small pointer-coarse:h-11",
  lg: "h-11 px-5 text-body",
}

function look({ variant = "primary", size = "md" }: Look, className?: string) {
  return clsx(
    "press inline-flex shrink-0 items-center justify-center gap-2 rounded-control font-medium whitespace-nowrap disabled:bg-surface-hover disabled:text-ink-soft",
    VARIANTS[variant],
    SIZES[size],
    className
  )
}

export function Button({
  variant,
  size,
  pending = false,
  className,
  children,
  ...props
}: Look & { pending?: boolean } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      {...props}
      disabled={pending || props.disabled}
      className={look({ variant, size }, className)}
    >
      {pending ? <Spinner /> : children}
    </button>
  )
}

export function ButtonLink({
  variant,
  size,
  className,
  ...props
}: Look & React.ComponentProps<typeof Link>) {
  return <Link {...props} className={look({ variant, size }, className)} />
}

export function IconButton({
  label,
  className,
  ...props
}: { label: string } & React.ComponentProps<"button">) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      {...props}
      className={clsx(
        "inline-flex size-9 shrink-0 press items-center justify-center rounded-control text-ink-soft hover:bg-surface-hover hover:text-ink disabled:opacity-50 pointer-coarse:size-11",
        className
      )}
    />
  )
}
