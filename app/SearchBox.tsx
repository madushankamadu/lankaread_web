"use client"

import {type Book } from "@/lib/schema"
import BookCard from "./BookCard"
import { useMemo, useState } from "react"
function SearchBox({books, children}: {books:Book[], children: React.ReactNode}) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase();
    return books.filter(
      b => b.title.toLocaleLowerCase().includes(q) || b.author.toLocaleLowerCase().includes(q)
    );
  }, [books, query])
  return (
    <>
    <section className="mb-10 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-100 px-8 py-12">
    {children}
    <div className="relative mt-8 max-w-xl">
                <svg
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by title or author"
                  className="w-full rounded-xl border border-stone-200 bg-white py-3 pl-12 pr-4 text-base shadow-sm outline-none transition focus:border-amber-400 focus:ring-4 focus:ring-amber-100"
                />
    </div>
  </section>

    <div className="mb-6 flex items-baseline justify-between">
          <h2 className="text-xl font-semibold">All books</h2>
          <p className="text-sm text-stone-500">{filtered.length} books</p>
    </div>
    {filtered.length === 0 ? (
      <div className="mt-6 rounded-xl border border-dashed border-stone-300 bg-white px-6 py-12 text-center">
        <p className="font-medium">No books found</p>
        <p className="mt-1 text-sm text-stone-500">Try a different title or author.</p>
      </div>

    ) :(
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {filtered.map((book) =>(
          <BookCard key={book.id} book={book}></BookCard>
        ))}
      </div>
    )
    }

    </>
  )
}

export default SearchBox