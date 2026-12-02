import "server-only"
import { readFile, writeFile } from "fs/promises";
import { type Book, type NewReview, BooklistSchema } from "./schema";
import path from "path";
import { cacheLife, cacheTag } from "next/cache";

const booksFilepath = path.join(process.cwd(), "data", "books.json");
export async function readBooks(): Promise<Book[]> {
    const raw: unknown = JSON.parse(await readFile(booksFilepath, "utf-8"));
    return BooklistSchema.parse(raw);
}

export async function saveBooks(books: Book[]): Promise<void>{
    await writeFile(booksFilepath, JSON.stringify(books, null, 2), "utf-8");
}

export async function getBooks() {
    "use cache"
    cacheTag("books");
    cacheLife("hours")
    const books = await readBooks();
    return books;
}

export async function getBook(id: string) {
    "use cache"
    cacheTag("books", `book-${id}`);
    cacheLife("hours");
    const books = await readBooks()
    return books.find(b => b.id === id);

}

// Write: no "use cache" here. Writes are never cached.
export async function addReview(bookId: string, input: NewReview): Promise<void> {
  const books = await readBooks();
  const book = books.find((b) => b.id === bookId);
  if (!book) throw new Error(`Book ${bookId} not found`);

  book.reviews.push({ id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...input });
  await saveBooks(books);
}
