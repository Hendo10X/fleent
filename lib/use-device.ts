"use client"

import { useEffect, useState } from "react"
import type { z } from "zod"
import { readDevice, writeDevice } from "@/lib/device-storage"

/** A value kept on this device. Null until it has been read. */
export function useDevice<S extends z.ZodType>(
  key: string,
  schema: S,
  fallback: z.output<S>
) {
  const [value, setValue] = useState<z.output<S> | null>(null)

  useEffect(() => {
    // Local storage only exists after mount, so this has to be an effect.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(readDevice(key, schema) ?? fallback)
    // The schema and fallback never change for a key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  function save(next: z.output<S>) {
    setValue(next)
    writeDevice(key, next)
  }
  return [value, save] as const
}
