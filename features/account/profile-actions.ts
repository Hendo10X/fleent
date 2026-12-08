"use server"

import { headers } from "next/headers"
import { revalidatePath } from "next/cache"
import { APIError } from "better-auth/api"
import { z } from "zod"
import { auth } from "@/features/account/auth"
import { UserError, userAction } from "@/features/account/user-action"

const UPLOAD_HOST = /(^|\.)(utfs\.io|ufs\.sh)$/

const avatarUrl = z
  .url()
  .refine(
    (url) =>
      url.startsWith("https://") && UPLOAD_HOST.test(new URL(url).hostname),
    "That isn't a photo uploaded to Fleent."
  )

const refresh = () => revalidatePath("/dashboard", "layout")

export const rename = userAction(
  z.object({
    name: z
      .string()
      .trim()
      .min(1, "Enter a name.")
      .max(120, "Enter a name up to 120 characters."),
  }),
  async ({ name }) => {
    await auth.api.updateUser({ body: { name }, headers: await headers() })
    refresh()
  }
)

export const setAvatar = userAction(
  z.object({ url: avatarUrl.nullable() }),
  async ({ url }) => {
    await auth.api.updateUser({
      body: { image: url },
      headers: await headers(),
    })
    refresh()
  }
)

export const deleteAccount = userAction(z.object({}), async () => {
  try {
    await auth.api.deleteUser({ body: {}, headers: await headers() })
  } catch (error) {
    // Better Auth only deletes on a recent sign-in.
    if (error instanceof APIError) {
      throw new UserError("Log out, log back in, then delete your account.")
    }
    throw error
  }
})
