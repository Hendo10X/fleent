import "server-only"
import { z } from "zod"
import { UserError } from "@/features/account/user-action"
import { askForJson } from "@/lib/ai"
import { MAX_STEPS } from "@/features/tasks/model"

const SYSTEM = `You break one piece of coursework into 2 to ${MAX_STEPS} small, doable steps.

Rules:
- Each step is a complete action that can be started in under 5 minutes.
- Concrete and physical. No motivational filler.
- Order matters: setup first, payoff last.
- Keep each step under 80 characters.
- Match the student's vocabulary.
- Never write the work itself: no drafted prose, final answers or code.

Output strictly as JSON with this shape, no prose, no markdown:
{ "steps": ["step one", "step two"] }`

const Reply = z.object({
  steps: z.array(z.string().trim().min(2).max(160)).min(2),
})

export async function suggestSteps(title: string): Promise<string[]> {
  const reply = await askForJson({
    system: SYSTEM,
    prompt: `Task: ${title}`,
    schema: Reply,
  })
  if (!reply) throw new UserError("Couldn't break that down. Try again.")
  return reply.steps.slice(0, MAX_STEPS)
}
