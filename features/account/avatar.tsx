import Image from "next/image"

export function Avatar({
  user,
  size,
}: {
  user: { name: string; image: string | null }
  size: number
}) {
  if (user.image) {
    return (
      <Image
        src={user.image}
        alt=""
        width={size}
        height={size}
        className="shrink-0 rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    )
  }
  return (
    <span
      aria-hidden
      className="flex shrink-0 items-center justify-center rounded-full bg-yellow font-semibold text-ink"
      style={{ width: size, height: size, fontSize: size * 0.42 }}
    >
      {user.name.trim().charAt(0).toUpperCase()}
    </span>
  )
}
