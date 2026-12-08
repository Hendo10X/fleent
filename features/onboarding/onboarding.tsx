"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { AnimatePresence, motion } from "motion/react"
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons"
import { toast } from "sonner"
import { FocusScene } from "@/features/scenes/focus-scene"
import { OutlineScene } from "@/features/scenes/outline-scene"
import { Stage, type Tone } from "@/features/scenes/stage"
import { StepsScene } from "@/features/scenes/steps-scene"
import { SyllabusScene } from "@/features/scenes/syllabus-scene"
import { setDailyMinutes } from "@/features/study/actions"
import {
  DAILY_MINUTES,
  minutesLabel,
  type DailyMinutes,
} from "@/features/study/settings"
import { SyllabusImport } from "@/features/syllabus/syllabus-import"
import { Button, IconButton } from "@/ui/button"
import { Choices } from "@/ui/choices"
import { Icon } from "@/ui/icon"
import { Logo } from "@/ui/logo"
import { easeSnap } from "@/ui/motion-root"

const SCENES: { tone: Tone; scene: React.ReactNode }[] = [
  { tone: "orange", scene: <SyllabusScene /> },
  { tone: "purple", scene: <FocusScene /> },
  { tone: "yellow", scene: <OutlineScene /> },
  { tone: "green", scene: <StepsScene /> },
]

/** Four short screens: hello, how much, one course, go. */
export function Onboarding({
  name,
  dailyMinutes: saved,
}: {
  name: string
  dailyMinutes: DailyMinutes
}) {
  const router = useRouter()
  const [step, setStep] = useState(0)
  const [minutes, setMinutes] = useState(saved)
  const [pending, startTransition] = useTransition()
  const { tone, scene } = SCENES[step]
  const next = () => setStep((current) => current + 1)

  /** Saved here, so leaving any later still counts as having been through. */
  function saveMinutes() {
    startTransition(async () => {
      const result = await setDailyMinutes({ dailyMinutes: minutes })
      if (result.ok) next()
      else toast.error(result.error)
    })
  }

  const screens = [
    <Question
      key="hello"
      title={`Hi ${name.trim().split(" ")[0]}. Let's empty your head.`}
      body="Fleent holds your deadlines, plans your days and sets up the first step."
    >
      <Button
        size="lg"
        className="w-full sm:w-auto sm:self-start"
        onClick={next}
      >
        Let&apos;s go
      </Button>
    </Question>,
    <Question
      key="minutes"
      title="How much can you do in a day?"
      body="A normal day, not your best one. You can change it later."
    >
      <Choices
        label="How much can you do in a day?"
        value={minutes}
        options={DAILY_MINUTES.map((value) => ({
          value,
          label: minutesLabel(value),
        }))}
        onChange={setMinutes}
      />
      <Button
        size="lg"
        className="w-full sm:w-auto sm:self-start"
        pending={pending}
        onClick={saveMinutes}
      >
        Continue
      </Button>
    </Question>,
    <Question
      key="course"
      title="Got a syllabus handy?"
      body="Fleent finds every deadline in it. You check the dates."
    >
      <SyllabusImport onSaved={next} />
      <button
        type="button"
        onClick={next}
        className="press self-start rounded-control py-2 font-medium"
      >
        Skip for now
      </button>
    </Question>,
    <Question
      key="done"
      title="That's it. You're set."
      body="One step at a time from here. Miss one, and the plan moves with you."
    >
      <Button
        size="lg"
        className="w-full sm:w-auto sm:self-start"
        onClick={() => router.push("/dashboard")}
      >
        See my day
      </Button>
    </Question>,
  ]

  return (
    <main className="flex min-h-svh flex-col gap-4 p-4 lg:grid lg:grid-cols-2">
      <div className="contents lg:flex lg:flex-col lg:px-8 lg:py-4">
        <header className="flex h-11 items-center gap-4">
          {step > 0 ? (
            <IconButton
              label="Back"
              className="-ml-2"
              onClick={() => setStep(step - 1)}
            >
              <Icon of={ArrowLeft01Icon} className="size-6" />
            </IconButton>
          ) : (
            <Logo />
          )}
          <div
            role="progressbar"
            aria-label="Getting started"
            aria-valuemin={1}
            aria-valuemax={SCENES.length}
            aria-valuenow={step + 1}
            className="ml-auto h-2 w-32 overflow-hidden rounded-full bg-surface-hover"
          >
            <motion.div
              className="h-full origin-left rounded-full bg-orange"
              initial={false}
              animate={{ scaleX: (step + 1) / SCENES.length }}
            />
          </div>
        </header>
        <div className="order-last flex flex-1 overflow-hidden py-4 lg:items-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={step}
              className="w-full max-w-lg"
              initial={{ x: 48, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -48, opacity: 0, transition: { duration: 0.15 } }}
            >
              {screens[step]}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="relative h-64 shrink-0 overflow-hidden rounded-panel lg:h-auto">
        <AnimatePresence initial={false}>
          <motion.div
            key={step}
            className="absolute inset-0 *:rounded-none"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-30%" }}
            transition={{ duration: 0.6, ease: easeSnap }}
          >
            <Stage tone={tone} className="h-full">
              <div className="flex w-full justify-center lg:scale-150">
                {scene}
              </div>
            </Stage>
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  )
}

function Question({
  title,
  body,
  children,
}: {
  title: string
  body: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-6 p-1">
      <div>
        <h1 className="text-section">{title}</h1>
        <p className="mt-3 text-lead text-ink-soft">{body}</p>
      </div>
      {children}
    </div>
  )
}
