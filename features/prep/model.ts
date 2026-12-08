import { z } from "zod"

/**
 * What Fleent sets out before a student arrives. Headings and questions only:
 * a section that isn't a question isn't a Prep, so finished work can't be one.
 */
export const Prep = z.object({
  sections: z
    .array(
      z.object({
        heading: z.string().trim().min(1).max(80),
        questions: z
          .array(z.string().trim().max(160).endsWith("?"))
          .min(1)
          .max(3),
      })
    )
    .min(2)
    .max(6),
  opener: z.string().trim().min(1).max(160),
})
export type Prep = z.infer<typeof Prep>

export const MAX_DRAFT = 60_000
