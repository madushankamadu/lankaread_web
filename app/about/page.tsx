import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About · LankaReads",
  description: "What LankaReads is and how it is built.",
};

const FEATURES = [
  {
    title: "Browse & search",
    body: "A catalog of Sri Lankan classics and modern books with instant client-side search.",
  },
  {
    title: "Honest reviews",
    body: "Read reviews and post your own. Every input is validated on the server before it is saved.",
  },
  {
    title: "AI book assistant",
    body: "Ask in plain language — “books under Rs. 1,500”, “what do readers say about Viragaya?” — and get answers grounded only in our catalog.",
  },
  {
    title: "Human in the loop",
    body: "The assistant can add a review for you, but only after you approve exactly what it will write.",
  },
];

const STACK = [
  ["Framework", "Next.js 16 (App Router, Server Components, Server Actions)"],
  ["Language", "TypeScript, Zod for runtime validation"],
  ["AI", "Vercel AI SDK with Google Gemini, tool calling & streaming"],
  ["Database", "Neon serverless Postgres"],
  ["Caching", "use cache with tag-based invalidation"],
  ["Styling", "Tailwind CSS"],
  ["Hosting", "Netlify, deployed from GitHub"],
];

const FLOW = [
  "You ask a question in the chat.",
  "The model decides which tool it needs: search the catalog or get a book’s details.",
  "The server runs that tool against the database and sends back a small, focused result.",
  "The model answers using only that data — it never invents books, prices or reviews.",
  "For anything that writes data, it pauses and asks for your approval first.",
];

const DECISIONS = [
  {
    title: "Server-first rendering",
    body: "Pages are rendered on the server and cached, so book pages load as static HTML and only the parts that change are streamed.",
  },
  {
    title: "Precise cache invalidation",
    body: "Each book’s data is tagged. Adding a review refreshes only that book, not the whole site.",
  },
  {
    title: "Validation at every boundary",
    body: "Form input, AI tool input and database rows all pass through the same Zod schemas.",
  },
  {
    title: "Safe AI writes",
    body: "Write tools require user approval, approvals are signed by the server so they can’t be forged, and the agent loop has a step limit.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto max-w-3xl px-6 py-10">
        <Link href="/" className="text-sm font-medium text-stone-500 hover:text-stone-900">
          ← Back to all books
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">About LankaReads</h1>
        <p className="mt-4 text-lg leading-relaxed text-stone-600">
          LankaReads is a small online bookstore for Sri Lankan literature — from Martin
          Wickramasinghe’s classics to modern novels. It is also a hands-on project exploring
          how to build a production-style Next.js app with a safe, useful AI assistant.
        </p>

        <section className="mt-12">
          <h2 className="text-xl font-semibold">What you can do</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
                <h3 className="font-medium">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{f.body}</p>
              </div>
            ))}
          </div>
          <Link
            href="/ask"
            className="mt-6 inline-flex items-center rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-700"
          >
            Try the AI assistant →
          </Link>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold">How the assistant works</h2>
          <ol className="mt-5 space-y-3">
            {FLOW.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <p className="pt-0.5 text-stone-700">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold">Engineering decisions</h2>
          <div className="mt-5 space-y-4">
            {DECISIONS.map((d) => (
              <div key={d.title} className="border-l-2 border-amber-500 pl-4">
                <h3 className="font-medium">{d.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-stone-600">{d.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <h2 className="text-xl font-semibold">Tech stack</h2>
          <dl className="mt-5 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {STACK.map(([label, value]) => (
              <div key={label} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:gap-6">
                <dt className="w-28 shrink-0 text-sm font-medium text-stone-500">{label}</dt>
                <dd className="text-sm text-stone-800">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 rounded-xl border border-stone-200 bg-white p-6">
          <h2 className="text-xl font-semibold">Built by</h2>
          <p className="mt-2 text-stone-700">
            <span className="font-medium">Nadun Madushanka</span> — full-stack software engineer
            working with Node.js, Laravel, React/Next.js and AI agents.
          </p>
          <a
            href="https://github.com/madushankamadu/lankaread_web"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-amber-700 hover:text-amber-800"
          >
            View the source on GitHub ↗
          </a>
        </section>
      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        © 2026 LankaReads
      </footer>
    </div>
  );
}
