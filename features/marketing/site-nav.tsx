import Link from "next/link"
import { SiteMenu } from "@/features/marketing/site-menu"
import { ButtonLink } from "@/ui/button"
import { EdgeBlur } from "@/ui/edge-blur"
import { Logo } from "@/ui/logo"

const LINKS = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
]

/** Phones have room for the pages the desktop leaves to the footer. */
const MENU_LINKS = [
  ...LINKS,
  { label: "Blog", href: "/blog" },
  { label: "Help", href: "/help" },
  { label: "Contact", href: "/contact" },
]

export function SiteNav() {
  return (
    <header className="fixed inset-x-0 top-0 isolate z-40">
      <EdgeBlur edge="top" />
      <div className="mx-auto flex h-16 max-w-5xl items-center px-4 sm:px-6">
        <Link href="/" aria-label="Fleent home" className="mr-auto">
          <Logo />
        </Link>
        <nav
          aria-label="Main"
          className="flex items-center gap-2 max-sm:hidden"
        >
          <div className="flex gap-6 pr-4 text-small font-medium">
            {LINKS.map(({ label, href }) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </div>
          <ButtonLink href="/login" variant="quiet">
            Log in
          </ButtonLink>
          <ButtonLink href="/signup">Get started</ButtonLink>
        </nav>
        <SiteMenu links={MENU_LINKS} />
      </div>
    </header>
  )
}
