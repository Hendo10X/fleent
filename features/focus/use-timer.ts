"use client"

import { useEffect, useReducer, useState } from "react"
import { Timer, leftMs, readyTimer, timerReducer } from "@/features/focus/timer"
import { readDevice, writeDevice } from "@/lib/device-storage"

/** A clock that survives a reload, one per task. */
export function useTimer(taskId: string, startNow: boolean) {
  const key = `fleent:timer:${taskId}`
  const [timer, send] = useReducer(timerReducer, readyTimer)
  const [now, setNow] = useState(0)
  const [restored, setRestored] = useState(false)

  useEffect(() => {
    const at = Date.now()
    const saved = readDevice(key, Timer)
    if (saved) send({ type: "restore", timer: saved })
    if (startNow) send({ type: "start", now: at })
    // Local storage only exists after mount, so this has to be an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(at)
    setRestored(true)
  }, [key, startNow])

  useEffect(() => {
    if (restored) writeDevice(key, timer)
  }, [key, timer, restored])

  const endsAt = timer.kind === "running" ? timer.endsAt : null
  useEffect(() => {
    if (endsAt === null) return
    const tick = () => {
      const at = Date.now()
      setNow(at)
      if (at >= endsAt) send({ type: "stop" })
    }
    tick()
    const interval = window.setInterval(tick, 250)
    return () => window.clearInterval(interval)
  }, [endsAt])

  return { timer, left: leftMs(timer, now), send }
}
