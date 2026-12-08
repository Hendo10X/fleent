import { MorningScene } from "@/features/marketing/scenes/chat-scene"
import { FocusScene } from "@/features/marketing/scenes/focus-scene"
import { NotesScene } from "@/features/marketing/scenes/notes-scene"
import { OutlineScene } from "@/features/marketing/scenes/outline-scene"
import { ReplanScene } from "@/features/marketing/scenes/replan-scene"
import { Stage, type Tone } from "@/features/marketing/scenes/stage"
import { StepsScene } from "@/features/marketing/scenes/steps-scene"
import { SyllabusScene } from "@/features/marketing/scenes/syllabus-scene"
import { WeekScene } from "@/features/marketing/scenes/week-scene"

type Stop = {
  id: string
  name: string
  title: string
  body: string
  why: string
  control: string
  tone: Tone
  scene: React.ReactNode
}

const TOUR: Stop[] = [
  {
    id: "plan",
    name: "Plan",
    title: "One upload, the whole semester.",
    body: "Give Fleent a syllabus and it pulls out every essay, exam and lab, then works backwards from each date.",
    why: "Planning a semester means holding fifteen weeks in your head at once. That is a lot to ask of anyone's working memory.",
    control: "No date counts until you confirm it.",
    tone: "orange",
    scene: <SyllabusScene />,
  },
  {
    id: "steps",
    name: "Small steps",
    title: "Big things, cut small.",
    body: "Tap once and an assignment becomes a few steps, the first so small it feels silly not to do it.",
    why: "“Write essay” isn't something you can do. “Open the rubric” is. A clear, physical first move is what gets you over the wall.",
    control: "Edit, remove or rewrite any step.",
    tone: "yellow",
    scene: <StepsScene />,
  },
  {
    id: "start",
    name: "Head start",
    title: "Never a blank page.",
    body: "Each assignment opens with an outline drawn from the rubric and one question to answer in your own words.",
    why: "It is far easier to answer a question than to face an empty document.",
    control: "Fleent asks. It never writes the answer.",
    tone: "purple",
    scene: <OutlineScene />,
  },
  {
    id: "focus",
    name: "Focus",
    title: "A timer that waits for you.",
    body: "One task, one clock. Wander off and Fleent saves where you were, so coming back takes seconds.",
    why: "Losing your place is what turns a five minute break into an evening. A note to yourself closes the gap.",
    control: "Sessions as short as you like. Pause whenever.",
    tone: "green",
    scene: <FocusScene />,
  },
  {
    id: "notes",
    name: "Notes",
    title: "Somewhere to put the other thought.",
    body: "Something unrelated always turns up. Write it down, let it go, and get back to work.",
    why: "A thought you are afraid of forgetting keeps tugging at you. One you have written down doesn't have to.",
    control: "Notes stay private and stay yours.",
    tone: "orange",
    scene: <NotesScene />,
  },
  {
    id: "replan",
    name: "Replan",
    title: "Bad days are in the plan.",
    body: "Miss a step and Fleent slides it to a day with room. You hear about it only if a deadline is really at risk.",
    why: "Falling behind feels bad, feeling bad makes it harder to look, and not looking puts you further behind. Fleent breaks the loop early.",
    control: "Move anything back if you disagree.",
    tone: "yellow",
    scene: <ReplanScene />,
  },
  {
    id: "messages",
    name: "Messages",
    title: "It comes to you.",
    body: "A short message on Telegram with the next small step. One word back is enough.",
    why: "An app you have to remember to open is one more thing to remember.",
    control: "Three a day at most, and never in quiet hours.",
    tone: "purple",
    scene: <MorningScene />,
  },
  {
    id: "week",
    name: "This week",
    title: "Proof you did something.",
    body: "Everything you finished in the last seven days, in one place, with nothing to keep up and nothing to lose.",
    why: "What got done is easy to forget, and what didn't is hard to. Seeing the list helps even it out.",
    control: "No streaks, scores or comparisons.",
    tone: "green",
    scene: <WeekScene />,
  },
]

export function FeatureTour() {
  return (
    <>
      <nav
        aria-label="Features"
        className="flex flex-wrap justify-center gap-2"
      >
        {TOUR.map(({ id, name }) => (
          <a
            key={id}
            href={`#${id}`}
            className="flex h-11 press items-center rounded-full bg-surface px-5 font-medium hover:bg-surface-hover"
          >
            {name}
          </a>
        ))}
      </nav>
      <div className="mt-20 flex flex-col gap-20 md:gap-32">
        {TOUR.map((stop) => (
          <section
            key={stop.id}
            id={stop.id}
            className="group grid scroll-mt-24 items-center gap-8 md:grid-cols-2 md:gap-16"
          >
            <div className="md:group-even:order-last">
              <Stage tone={stop.tone} className="h-96 md:h-112">
                {stop.scene}
              </Stage>
            </div>
            <div>
              <h2 className="text-section">{stop.title}</h2>
              <p className="mt-4 text-lead text-ink-soft">{stop.body}</p>
              <h3 className="mt-8">Why it helps</h3>
              <p className="mt-1 text-ink-soft">{stop.why}</p>
              <h3 className="mt-5">You stay in charge</h3>
              <p className="mt-1 text-ink-soft">{stop.control}</p>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
