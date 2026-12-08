import Link from "next/link"
import { Logo } from "@/ui/logo"

export function AuthPage({
  title,
  other,
  children,
}: {
  title: string
  other: { question: string; label: string; href: string }
  children: React.ReactNode
}) {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-sm flex-col justify-center gap-8 px-4 py-16">
      <Link href="/" aria-label="Fleent home" className="self-start">
        <Logo />
      </Link>
      <h1 className="text-title">{title}</h1>
      {children}
      <p className="text-ink-soft">
        {other.question}{" "}
        <Link
          href={other.href}
          className="font-medium text-ink underline underline-offset-4"
        >
          {other.label}
        </Link>
      </p>
    </main>
  )
}
