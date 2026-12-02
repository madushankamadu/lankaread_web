import Link from "next/link";
import Chat from "./Chat";

export default function AskPage() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <main className="mx-auto flex h-screen max-w-3xl flex-col px-6 py-8">
        <Link href="/" className="text-sm font-medium text-stone-500 hover:text-stone-900">
          ← Back to all books
        </Link>
        <h1 className="mt-4 text-3xl font-bold tracking-tight">Ask LankaReads</h1>
        <p className="mt-1 text-stone-600">Ask about books, prices and reviews in our catalog.</p>
        <Chat />
      </main>
    </div>
  );
}
