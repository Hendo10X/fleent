import "server-only"
import { createGroq } from "@ai-sdk/groq"
import { generateText } from "ai"
import type { z } from "zod"

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY })

/**
 * Null when the reply isn't the shape asked for. JSON is asked for in the
 * prompt because most Groq models lack json_schema.
 */
export async function askForJson<S extends z.ZodType>({
  system,
  prompt,
  schema,
}: {
  system: string
  prompt: string
  schema: S
}): Promise<z.output<S> | null> {
  const { text } = await generateText({
    model: groq("llama-3.3-70b-versatile"),
    system,
    prompt,
    temperature: 0.3,
  })
  const reply = schema.safeParse(firstJsonObject(text))
  return reply.success ? reply.data : null
}

function firstJsonObject(text: string): unknown {
  try {
    return JSON.parse(text.slice(text.indexOf("{"), text.lastIndexOf("}") + 1))
  } catch {
    return null
  }
}
