import { contentType, shareImage, size } from "@/features/marketing/share-image"

export { contentType, size }
export const alt = "Fleent"

export default function Image() {
  return shareImage(
    "orange",
    ["fleent"],
    <div
      style={{
        ...size,
        position: "absolute",
        left: 0,
        top: 0,
        display: "flex",
      }}
    >
      <Pointer
        name="Fleent"
        color="#ffffff"
        fill="#a500ff"
        turn={180}
        arrow={{ left: 122, top: 122 }}
        label={{ left: 64, top: 62 }}
      />
      <Pointer
        name="You"
        color="#1b1b1b"
        fill="#c6ff00"
        turn={0}
        arrow={{ left: 972, top: 412 }}
        label={{ left: 1034, top: 500 }}
      />
    </div>
  )
}

type Spot = { left: number; top: number }

/** The landing page cursor, standing still. Unturned, it points up and left. */
function Pointer({
  name,
  color,
  fill,
  turn,
  arrow,
  label,
}: {
  name: string
  color: string
  fill: string
  turn: number
  arrow: Spot
  label: Spot
}) {
  return (
    <div
      style={{
        ...size,
        position: "absolute",
        left: 0,
        top: 0,
        display: "flex",
      }}
    >
      <svg
        viewBox="0 0 24 24"
        width={104}
        height={104}
        style={{
          position: "absolute",
          ...arrow,
          transform: `rotate(${turn}deg)`,
        }}
      >
        <path
          d="M3 2.5 21 10l-7.8 2.9L10 21Z"
          fill={fill}
          stroke="#ffffff"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          ...label,
          display: "flex",
          padding: "10px 22px",
          borderRadius: 16,
          background: fill,
          color,
          fontSize: 40,
        }}
      >
        {name}
      </div>
    </div>
  )
}
