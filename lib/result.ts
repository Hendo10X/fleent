/** What a server action hands back. Failures are values, never thrown. */
export type Result<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string }
