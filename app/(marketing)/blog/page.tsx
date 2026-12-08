import type { Metadata } from "next"
import { PageTitle } from "@/features/marketing/parts"

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes on ADHD, studying and getting going.",
}

const POSTS = [
  {
    title:
      'The Wall of Awful: why "just start" is the worst advice for ADHD brains',
    excerpt:
      "If \"just start\" worked, you'd already be done. Here's what's actually happening in your brain when a tiny task feels impossible – and the one thing that gets you over the wall.",
    date: "Mar 12, 2026",
  },
  {
    title: "Why every Fleent task ends in a physical 10-second action",
    excerpt:
      "Mental tasks blur into worry. Physical ones don't. We dig into the friction-mapping research that shaped Fleent's core mechanic.",
    date: "Mar 04, 2026",
  },
  {
    title:
      "How calendar gap detection actually works (and what it doesn't read)",
    excerpt:
      "Privacy-first scheduling means we look at the shape of your day, never the contents. A peek at how Fleent finds the white space.",
    date: "Feb 24, 2026",
  },
  {
    title: 'We track "days you started" – not days you finished. Here\'s why.',
    excerpt:
      "Most apps shame you back into the loop. We celebrate the smallest brave thing: showing up. The streak philosophy behind Fleent.",
    date: "Feb 11, 2026",
  },
  {
    title: "The AI in Fleent doesn't write your tasks – it shrinks them",
    excerpt:
      "We had a chance to bolt on a chatbot. We didn't. Here's our quiet stance on AI inside the product, and what it actually does.",
    date: "Jan 30, 2026",
  },
  {
    title:
      "What we shipped in January: voice dump, three new flips, calendar v2",
    excerpt:
      "A short walk through the past month of releases – and the small thing we got right that took twelve attempts.",
    date: "Jan 15, 2026",
  },
]

export default function BlogPage() {
  return (
    <>
      <PageTitle title="Notes on starting." />
      <div className="mx-auto flex max-w-2xl flex-col gap-12">
        {POSTS.map((post) => (
          <article key={post.title}>
            <h2 className="text-lead">{post.title}</h2>
            <p className="mt-2 text-ink-soft">{post.excerpt}</p>
            <p className="mt-2 text-small text-ink-soft">{post.date}</p>
          </article>
        ))}
      </div>
    </>
  )
}
