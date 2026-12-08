import "server-only"
import { createGroq } from "@ai-sdk/groq"
import { generateText } from "ai"
import { z } from "zod"
import { UserError } from "@/features/account/user-action"
import { MAX_STEPS } from "@/features/tasks/model"

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })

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

// JSON is asked for in the prompt because most Groq models lack json_schema.
export async function suggestSteps(title: string): Promise<string[]> {
  const { text } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    system: SYSTEM,
    prompt: `Task: ${title}`,
    temperature: 0.4,
  })

  const reply = Reply.safeParse(firstJsonObject(text))
  if (!reply.success) {
    throw new UserError("Couldn't break that down. Try again.")
  }
  return reply.data.steps.slice(0, MAX_STEPS)
}

function firstJsonObject(text: string): unknown {
  try {
    return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1))
  } catch {
    return null
  }
}
