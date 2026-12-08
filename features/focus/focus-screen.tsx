"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Minus, Plus } from "@phosphor-icons/react"
import { z } from "zod"
import { LENGTHS, clockFace } from "@/features/focus/timer"
import { useTimer } from "@/features/focus/use-timer"
import { nextMove, type Task } from "@/features/tasks/model"
import { useTasks } from "@/features/tasks/use-tasks"
import { readDevice, writeDevice } from "@/lib/device-storage"
import { Button, IconButton } from "@/ui/button"
import { Check } from "@/ui/check"
import { Input } from "@/ui/field"
import { Screen } from "@/ui/screen"

export function FocusScreen({
  task: saved,
  startNow,
}: {
  task: Task | null
  startNow: boolean
}) {
  const router = useRouter()
  const store = useTasks(saved ? [saved] : [])
  const task = store.tasks.at(0) ?? null
  const taskId = saved?.id ?? "free"
  const { timer, left, send } = useTimer(taskId, startNow)
  const [note, setNote] = useResumeNote(taskId)

  useEffect(() => {
    if (timer.kind !== "running") return
    const previous = document.title
    document.title = `${clockFace(left)} · Fleent`
    return () => {
      document.title = previous
    }
  }, [timer.kind, left])

  function leave(finished: boolean) {
    if (task && finished) store.setTask(task.id, true)
    if (finished) setNote("")
    send({ type: "reset" })
    router.push("/dashboard")
  }

  return (
    <Screen title={task ? nextMove(task) : "Focus"}>
      {timer.kind === "stopped" ? (
        <form
          className="flex flex-col gap-4 rounded-panel bg-surface p-6"
          onSubmit={(event) => {
            event.preventDefault()
            leave(false)
          }}
        >
          <h2 className="text-lead">Where were you?</h2>
          <Input
            autoFocus
            aria-label="Where were you?"
            placeholder="Halfway through the method section"
            value={note}
            maxLength={200}
            className="bg-canvas"
            onChange={(event) => setNote(event.target.value)}
          />
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="lg">
              Save my place
            </Button>
            {task && (
              <Button size="lg" variant="plain" onClick={() => leave(true)}>
                It&apos;s done
              </Button>
            )}
            <Button
              size="lg"
              variant="plain"
              onClick={() => send({ type: "reset" })}
            >
              Keep going
            </Button>
          </div>
        </form>
      ) : (
        <section className="flex flex-col items-center gap-6 rounded-panel bg-surface px-6 py-12">
          <div className="flex items-center gap-4">
            {timer.kind === "ready" && (
              <IconButton
                label="Five minutes less"
                disabled={timer.minutes <= LENGTHS.min}
                onClick={() => send({ type: "adjust", by: -LENGTHS.step })}
              >
                <Minus className="size-5" />
              </IconButton>
            )}
            <span
              role="timer"
              className="text-display font-semibold tabular-nums"
            >
              {clockFace(left)}
            </span>
            {timer.kind === "ready" && (
              <IconButton
                label="Five minutes more"
                disabled={timer.minutes >= LENGTHS.max}
                onClick={() => send({ type: "adjust", by: LENGTHS.step })}
              >
                <Plus className="size-5" />
              </IconButton>
            )}
          </div>
          <div className="flex gap-2">
            {timer.kind === "running" ? (
              <Button
                size="lg"
                onClick={() => send({ type: "pause", now: Date.now() })}
              >
                Pause
              </Button>
            ) : (
              <Button
                size="lg"
                onClick={() => send({ type: "start", now: Date.now() })}
              >
                {timer.kind === "paused" ? "Carry on" : "Start"}
              </Button>
            )}
            {timer.kind !== "ready" && (
              <Button
                size="lg"
                variant="plain"
                onClick={() => send({ type: "stop" })}
              >
                Stop
              </Button>
            )}
          </div>
        </section>
      )}

      {note && timer.kind !== "stopped" && (
        <section>
          <h2 className="text-lead">Where you left off</h2>
          <p className="mt-1 text-ink-soft">{note}</p>
        </section>
      )}

      {task && task.steps.length > 0 && (
        <section>
          <h2 className="mb-2 text-lead">{task.title}</h2>
          <ul>
            {task.steps.map((step) => (
              <li key={step.id} className="flex min-h-12 items-center gap-3">
                <Check
                  checked={step.done}
                  label={step.title}
                  onChange={(done) => store.setStep(task.id, step.id, done)}
                />
                {step.title}
              </li>
            ))}
          </ul>
        </section>
      )}
    </Screen>
  )
}

function useResumeNote(taskId: string) {
  const key = `fleent:left-off:${taskId}`
  const [note, setNote] = useState("")

  useEffect(() => {
    // Local storage only exists after mount, so this has to be an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNote(readDevice(key, z.string()) ?? "")
  }, [key])

  return [
    note,
    (next: string) => {
      setNote(next)
      writeDevice(key, next)
    },
  ] as const
}
