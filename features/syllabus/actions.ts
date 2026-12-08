"use server"

import { z } from "zod"
import { UserError, userAction } from "@/features/account/user-action"
import { extractDeadlines } from "@/features/syllabus/extract"
import { MAX_FILE_BYTES } from "@/features/syllabus/model"
import { readFile } from "@/features/syllabus/read-file"
import { getToday } from "@/lib/today"

/** Reads a syllabus. Nothing is saved until the student has checked it. */
export const readSyllabus = userAction(
  z.object({
    source: z.union([
      z.string().max(200_000, "That's too long. Paste the schedule part."),
      z
        .instanceof(File)
        .refine(
          (file) => file.size <= MAX_FILE_BYTES,
          "Use a file under 4 MB."
        ),
    ]),
  }),
  async ({ source }) => {
    const text = (
      typeof source === "string" ? source : await readFile(source)
    ).trim()
    if (text.length < 40) {
      throw new UserError("There's no text in that one. Paste it instead.")
    }
    return extractDeadlines(text, await getToday())
  }
)
