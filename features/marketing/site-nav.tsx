import Link from "next/link"
import { ButtonLink } from "@/ui/button"
import { EdgeBlur } from "@/ui/edge-blur"
import { Logo } from "@/ui/logo"

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 isolate z-40">
      <EdgeBlur edge="top" />
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-5xl items-center gap-2 px-4 sm:px-6"
      >
        <Link href="/" aria-label="Fleent home" className="mr-auto">
          <Logo />
        </Link>
        <div className="hidden gap-6 pr-4 text-small font-medium sm:flex">
          <Link href="/features">Features</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about">About</Link>
        </div>
        <ButtonLink href="/login" variant="quiet">
          Log in
        </ButtonLink>
        <ButtonLink href="/signup">Get started</ButtonLink>
      </nav>
    </header>
  )
}
