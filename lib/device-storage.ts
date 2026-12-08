import type { z } from "zod"

/** Reads JSON kept on this device. Anything missing or malformed is null. */
export function readDevice<S extends z.ZodType>(
  key: string,
  schema: S
): z.output<S> | null {
  try {
    const parsed = schema.safeParse(
      JSON.parse(window.localStorage.getItem(key) ?? "null")
    )
    return parsed.success ? parsed.data : null
  } catch {
    return null
  }
}

/** Returns false when the browser refuses, such as in private mode. */
export function writeDevice(key: string, value: unknown): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
