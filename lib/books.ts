import "server-only"
import { neon } from "@neondatabase/serverless";
import { type Book, type NewReview, BooklistSchema } from "./schema";
import { cacheLife, cacheTag } from "next/cache";
const sql = neon(process.env.DATABASE_URL!);

export async function readBooks(): Promise<Book[]> {
    const rows = await sql`
    SELECT b.id, b.title, b.author, b.price,
           b.cover_url AS "coverUrl", b.description,
           COALESCE(
             json_agg(json_build_object(
               'id', r.id, 'name', r.name, 'rating', r.rating, 'comment', r.comment,
               'createdAt', to_char(r.created_at AT TIME ZONE 'UTC', 'YYYY-MM-DD"T"HH24:MI:SS.MS"Z"')
             ) ORDER BY r.created_at) FILTER (WHERE r.id IS NOT NULL),
             '[]'
           ) AS reviews
    FROM books b
    LEFT JOIN reviews r ON r.book_id = b.id
    GROUP BY b.id
    ORDER BY b.id`;
    return BooklistSchema.parse(rows);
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
  // FK on reviews.book_id rejects unknown books, so no manual existence check.
  await sql`
    INSERT INTO reviews (id, book_id, name, rating, comment)
    VALUES (${crypto.randomUUID()}, ${bookId}, ${input.name}, ${input.rating}, ${input.comment})`;
}


export async function searchBookIdsByEmbedding(
    embedding: number[],
    maxPrice?: number,
    limit = 5
): Promise<string[]> {
    const rows = await sql`SELECT id FROM books
    WHERE embedding IS NOT NULL
    AND (${maxPrice ?? null}::numeric IS NULL OR price <= ${maxPrice ?? null})
    ORDER BY embedding <=> ${JSON.stringify(embedding)}::vector
    LIMIT ${limit}`;

    return rows.map((r) => r.id as string);
}