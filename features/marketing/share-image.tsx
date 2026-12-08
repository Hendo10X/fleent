import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"

export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

/** Image rendering can't read globals.css, so the accents are repeated here. */
const TONES = {
  orange: { background: "#ec5500", color: "#ffffff" },
  purple: { background: "#a500ff", color: "#ffffff" },
  yellow: { background: "#ffcb00", color: "#1b1b1b" },
  green: { background: "#c6ff00", color: "#1b1b1b" },
}

const TEXT_WIDTH = 1060
const TALLEST = { oneLine: 280, twoLines: 210 }
/** Average width of an Instrument Sans letter, as a share of its size. */
const LETTER = 0.54

/** What a link to a page looks like when shared: one color, a few huge words. */
export async function shareImage(
  tone: keyof typeof TONES,
  lines: [string] | [string, string],
  overlay?: React.ReactNode
) {
  const font = await readFile(
    join(process.cwd(), "app/fonts/instrument-sans-latin-600-normal.woff")
  )
  const longest = Math.max(...lines.map((line) => line.length))
  const fontSize = Math.min(
    lines.length === 1 ? TALLEST.oneLine : TALLEST.twoLines,
    Math.floor(TEXT_WIDTH / (longest * LETTER))
  )

  return new ImageResponse(
    <div
      style={{
        ...TONES[tone],
        width: "100%",
        height: "100%",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Instrument Sans",
        fontSize,
        lineHeight: 1.05,
      }}
    >
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
      {overlay}
    </div>,
    {
      ...size,
      fonts: [{ name: "Instrument Sans", data: font, weight: 600 }],
    }
  )
}
