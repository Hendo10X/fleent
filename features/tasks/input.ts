import { z } from "zod"
import { KIND_NAMES } from "@/features/tasks/model"

export const title = z
  .string()
  .trim()
  .min(1, "Give it a name first.")
  .max(200, "Keep it under 200 characters.")

export const taskInput = z.object({
  id: z.uuid(),
  title,
  kind: z.enum(KIND_NAMES),
  dueOn: z.iso.date("Pick a real date.").nullable(),
})
export type TaskInput = z.infer<typeof taskInput>
