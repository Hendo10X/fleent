import "server-only"
import { UserError } from "@/features/account/user-action"
import { Prep } from "@/features/prep/model"
import { KINDS, type Task } from "@/features/tasks/model"
import { askForJson } from "@/lib/ai"

const SYSTEM = `You set out a piece of coursework so a student with ADHD doesn't face a blank page.

Give 3 to 5 sections. Each has a short heading and 1 or 2 guiding questions.
- Essay or report: the sections of the piece.
- Exam: the topics to revise. Problem set: what to check for each kind of problem.
- Presentation: the slides. Reading: what to look for in each part.

Rules:
- Never write the work itself: no drafted prose, answers, thesis or code.
- Every question is under 140 characters and ends with a question mark.
- opener is one very small prompt that gets a first messy sentence out, under 140 characters.

Output strictly as JSON with this shape, no prose, no markdown:
{ "sections": [{ "heading": "", "questions": ["?"] }], "opener": "" }`

export async function suggestPrep(task: Task): Promise<Prep> {
  const prep = await askForJson({
    system: SYSTEM,
    prompt: [
      `${KINDS[task.kind].label}: ${task.title}`,
      task.course && `Course: ${task.course.name}`,
    ]
      .filter(Boolean)
      .join("\n"),
    schema: Prep,
  })
  if (!prep) throw new UserError("Couldn't set that up. Try again.")
  return prep
}
