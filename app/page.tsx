import { getBooks } from "@/lib/books";
import SearchBox from "./SearchBox";
import Link from "next/link";

export default async function HomePage() {

  const books = await getBooks();

  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <header className="sticky top-0 z-10 border-b border-stone-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-lg font-bold text-white">
              L
            </span>
            <span className="text-xl font-semibold tracking-tight">LankaReads</span>
          </Link>
          <nav className="flex items-center gap-6 text-sm font-medium text-stone-600">
            <Link href="/" className="text-stone-900">Books</Link>
            <Link href="/ask" className="hover:text-stone-900">Ask AI</Link>
            <Link href="/about" className="hover:text-stone-900">About</Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
          
            <SearchBox books={books}>

              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Discover Sri Lankan stories
              </h1>
              <p className="mt-3 max-w-xl text-stone-600">
                Browse classic and modern books, read honest reviews, and share your own.
              </p>
            </SearchBox>

      </main>

      <footer className="border-t border-stone-200 py-8 text-center text-sm text-stone-500">
        © 2026 LankaReads
      </footer>
    </div>
  );
}
