import type { Metadata } from "next"
import localFont from "next/font/local"
import { MotionRoot } from "@/ui/motion-root"
import { Toaster } from "@/ui/toaster"
import "./globals.css"

const instrument = localFont({
  src: "./fonts/instrument-sans-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-instrument",
})

const geist = localFont({
  src: "./fonts/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist",
})

export const metadata: Metadata = {
  title: { default: "Fleent", template: "%s · Fleent" },
  description:
    "Upload your syllabus. Fleent plans the semester and starts the work. You just keep going.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${geist.variable}`}>
      <body>
        <MotionRoot>{children}</MotionRoot>
        <Toaster />
      </body>
    </html>
  )
}
