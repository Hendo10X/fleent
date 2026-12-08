import { clsx } from "clsx"

/** Progressive blur behind a fixed bar. Three layers keeps it cheap to paint. */
export function EdgeBlur({ edge }: { edge: "top" | "bottom" }) {
  const direction = edge === "top" ? "to bottom" : "to top"
  return (
    <div
      aria-hidden
      className={clsx(
        "pointer-events-none absolute inset-x-0 -z-10 h-24",
        edge === "top" ? "top-0" : "bottom-0"
      )}
    >
      {[
        [1, 100],
        [3, 75],
        [8, 50],
      ].map(([blur, reach]) => (
        <div
          key={blur}
          className="absolute inset-0"
          style={{
            backdropFilter: `blur(${blur}px)`,
            maskImage: `linear-gradient(${direction}, black, transparent ${reach}%)`,
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(${direction}, var(--color-canvas) 50%, transparent)`,
        }}
      />
    </div>
  )
}
