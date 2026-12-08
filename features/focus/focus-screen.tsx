"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons"
import { clsx } from "clsx"
import { z } from "zod"
import { LENGTHS, clockFace } from "@/features/focus/timer"
import { useTimer } from "@/features/focus/use-timer"
import { PageEditor } from "@/features/prep/page-editor"
import type { Page } from "@/features/prep/queries"
import { BreakdownPanel } from "@/features/tasks/breakdown-panel"
import { nextMove, type Task } from "@/features/tasks/model"
import { useTasks } from "@/features/tasks/use-tasks"
import { readDevice, writeDevice } from "@/lib/device-storage"
import { Button, IconButton } from "@/ui/button"
import { Check } from "@/ui/check"
import { Input } from "@/ui/field"
import { Icon } from "@/ui/icon"
import { Screen } from "@/ui/screen"

type Work = { task: Task; page: Page }

export function FocusScreen({
  work,
  startNow,
}: {
  work: Work | null
  startNow: boolean
}) {
  const saved = work?.task ?? null
  const router = useRouter()
  const store = useTasks(saved ? [saved] : [])
  const task = store.tasks.at(0) ?? null
  const taskId = saved?.id ?? "free"
  const { timer, left, send } = useTimer(taskId, startNow)
  const [note, setNote] = useResumeNote(taskId)
  const [breakingDown, setBreakingDown] = useState(false)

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
    <Screen
      title={task ? task.title : "Focus"}
      actions={
        task && (
          <Button
            variant="quiet"
            onClick={() =>
              task.done ? store.setTask(task.id, false) : leave(true)
            }
          >
            {task.done ? "Not done yet" : "Mark as done"}
          </Button>
        )
      }
    >
      <div
        className={clsx(
          "grid items-start gap-8",
          work && "lg:grid-cols-[1fr_20rem]"
        )}
      >
        <div className="flex min-w-0 flex-col gap-6 lg:order-last">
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
                className="bg-canvas!"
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
              {task && task.steps.length > 0 && !task.done && (
                <p className="text-center text-balance">{nextMove(task)}</p>
              )}
              <div className="flex items-center gap-2">
                {timer.kind === "ready" && (
                  <IconButton
                    label="Five minutes less"
                    disabled={timer.minutes <= LENGTHS.min}
                    onClick={() => send({ type: "adjust", by: -LENGTHS.step })}
                  >
                    <Icon of={MinusSignIcon} />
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
                    <Icon of={Add01Icon} />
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

          {task && (
            <section>
              <h2 className="mb-2 text-lead">Steps</h2>
              {task.steps.length > 0 ? (
                <ul>
                  {task.steps.map((step) => (
                    <li
                      key={step.id}
                      className="flex min-h-12 items-center gap-3"
                    >
                      <Check
                        checked={step.done}
                        label={step.title}
                        onChange={(done) =>
                          store.setStep(task.id, step.id, done)
                        }
                      />
                      <span
                        className={clsx(
                          "min-w-0 wrap-anywhere",
                          step.done && "text-ink-soft line-through"
                        )}
                      >
                        {step.title}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : breakingDown ? (
                <BreakdownPanel
                  title={task.title}
                  onUse={(steps) => store.addSteps(task.id, steps)}
                  onCancel={() => setBreakingDown(false)}
                />
              ) : (
                <Button variant="quiet" onClick={() => setBreakingDown(true)}>
                  Break it down for me
                </Button>
              )}
            </section>
          )}
        </div>

        {work && (
          <PageEditor
            taskId={work.task.id}
            prep={work.page.prep}
            draft={work.page.draft}
          />
        )}
      </div>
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
