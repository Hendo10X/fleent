import { Disclosure } from "@/ui/disclosure"

const QUESTIONS = [
  {
    question: "Do I need an ADHD diagnosis?",
    answer:
      "No. Fleent is built around how ADHD makes starting hard, but plenty of students recognise that without a diagnosis.",
  },
  {
    question: "Does Fleent write my essays?",
    answer:
      "Never. It makes outlines, checklists, questions and practice problems. If you ask it to write the assignment, it says no and offers the next small step.",
  },
  {
    question: "What if it reads a deadline wrong?",
    answer:
      "You confirm every date before it counts, with the line of your syllabus it came from next to it. Anything Fleent isn't sure about is marked in yellow.",
  },
  {
    question: "What happens when I fall behind?",
    answer:
      "Fleent moves the step and says nothing. If a deadline is actually at risk, you get one message with one fix.",
  },
  {
    question: "How often will it message me?",
    answer: "Three times a day at most, and never in your quiet hours.",
  },
  {
    question: "Is my coursework used to train AI?",
    answer:
      "No. Your files and notes are yours, and you can delete them all from Settings.",
  },
]

export function Questions() {
  return (
    <section className="mt-20 grid gap-6 sm:mt-32 md:grid-cols-[1fr_2fr]">
      <h2 className="text-section">Questions</h2>
      <div className="flex flex-col gap-2">
        {QUESTIONS.map(({ question, answer }) => (
          <Disclosure
            key={question}
            title={<h3 className="text-lead">{question}</h3>}
          >
            <p className="max-w-prose pt-1 pb-4 text-ink-soft">{answer}</p>
          </Disclosure>
        ))}
      </div>
    </section>
  )
}
