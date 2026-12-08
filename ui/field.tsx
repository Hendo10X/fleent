import { useId } from "react"
import { clsx } from "clsx"

const CONTROL =
  "w-full rounded-control bg-surface px-3 font-sub text-body text-ink max-sm:text-[16px] placeholder:text-ink-soft hover:bg-surface-hover focus:bg-surface focus:outline-2 focus:-outline-offset-2 focus:outline-ink aria-invalid:outline-2 aria-invalid:-outline-offset-2 aria-invalid:outline-red"

export function Input({ className, ...props }: React.ComponentProps<"input">) {
  return <input {...props} className={clsx(CONTROL, "h-11", className)} />
}

export function Textarea({
  className,
  ...props
}: React.ComponentProps<"textarea">) {
  return (
    <textarea
      {...props}
      className={clsx(CONTROL, "resize-none py-2.5", className)}
    />
  )
}

/** Label, input and error as one unit, so none can ship without the others. */
export function Field({
  label,
  error,
  trailing,
  ...input
}: {
  label: string
  error?: string
  trailing?: React.ReactNode
} & React.ComponentProps<"input">) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-small font-medium">
        {label}
      </label>
      <div className="relative">
        <Input
          {...input}
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          className={clsx(trailing && "pr-12")}
        />
        {trailing && (
          <div className="absolute inset-y-0 right-1 flex items-center">
            {trailing}
          </div>
        )}
      </div>
      {error && (
        <p id={`${id}-error`} role="alert" className="text-small">
          {error}
        </p>
      )}
    </div>
  )
}

/** A short list of choices, as the device already knows how to show it. */
export function Select({
  label,
  options,
  ...select
}: {
  label: string
  options: { value: string; label: string }[]
} & React.ComponentProps<"select">) {
  const id = useId()
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-small font-medium">
        {label}
      </label>
      <select id={id} {...select} className={clsx(CONTROL, "h-11")}>
        {options.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
