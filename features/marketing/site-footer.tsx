import Link from "next/link"

const GROUPS = [
  {
    title: "Product",
    links: [
      ["Features", "/features"],
      ["Pricing", "/pricing"],
      ["Changelog", "/changelog"],
      ["Status", "/status"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Blog", "/blog"],
      ["Careers", "/careers"],
    ],
  },
  {
    title: "Support",
    links: [
      ["Help", "/help"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Legal",
    links: [
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
]

export function SiteFooter() {
  return (
    <footer className="bg-orange text-canvas">
      <div className="@container mx-auto w-full max-w-5xl overflow-hidden px-4 pt-16 pb-4 sm:px-6">
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {GROUPS.map(({ title, links }) => (
            <div key={title}>
              <h2 className="text-small">{title}</h2>
              <ul className="mt-3 flex flex-col gap-2 font-sub text-small">
                {links.map(([label, href]) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="underline-offset-4 hover:underline"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <Wordmark />
      </div>
    </footer>
  )
}

/** Fleent, as wide as the page. Letters hop out from under the pointer. */
function Wordmark() {
  return (
    <Link
      href="/"
      aria-label="Fleent home"
      className="mt-16 flex justify-center text-[36cqw] leading-none font-semibold"
    >
      {"fleent".split("").map((letter, index) => (
        <span
          key={index}
          aria-hidden
          className="transition-transform duration-350 ease-snap hover:-translate-y-[4cqw]"
        >
          {letter}
        </span>
      ))}
    </Link>
  )
}
