import "server-only"
import type { z } from "zod"
import { getUser, type CurrentUser } from "@/features/account/session"
import type { Result } from "@/lib/result"

/** An expected failure whose message is safe to show the student. */
export class UserError extends Error {}

/**
 * The boundary every mutation crosses: checks the session, parses the input
 * and turns failures into a Result. Code inside `run` can trust both.
 */
export function userAction<S extends z.ZodType, T>(
  schema: S,
  run: (input: z.output<S>, user: CurrentUser) => Promise<T>
) {
  return async (raw: z.input<S>): Promise<Result<T>> => {
    const user = await getUser()
    if (!user) return { ok: false, error: "You're signed out. Log in again." }

    const input = schema.safeParse(raw)
    if (!input.success) {
      return { ok: false, error: input.error.issues[0].message }
    }

    try {
      return { ok: true, data: await run(input.data, user) }
    } catch (error) {
      if (error instanceof UserError) return { ok: false, error: error.message }
      console.error(error)
      return { ok: false, error: "Something went wrong. Try again." }
    }
  }
}
