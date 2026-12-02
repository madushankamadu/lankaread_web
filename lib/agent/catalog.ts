import "server-only";
import { getBook, getBooks, addReview } from "../books";
import {z} from "zod";
import {getAverage} from "@/lib/rating"
import { NewReviewSchema } from "../schema";
import { revalidateTag } from "next/cache";
import { after } from "next/server";

export const SearchBooksInput = z.object({
    query: z.string().optional().describe("Words to match in the title or author"),
    author: z.string().optional().describe("Author name; partial match is fine"),
    maxPrice: z.number().optional().describe("Maximum price in LKR"),
    minRating: z.number().min(1).max(5).optional().describe("Minimum average rating, 1-5"),
});

export const GetBookDetailsInput = z.object({
    id:z.string().describe("Book id from searchBooks results, e.g. 'b1'"),
});
export const AddReviewInputSchema = NewReviewSchema.extend({
    bookId:z.string().describe("Book id from searchBooks, e.g. 'b1'"),
})
export type GetBookDetails = z.infer<typeof GetBookDetailsInput>
export type SearchBooksInput = z.infer<typeof SearchBooksInput>

export async function getBookDetails(input: GetBookDetails){
    const book = await getBook(input.id);
    if (!book) return { error: `No book with id ${input.id}` }

    const recentReviews = [...book.reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0,5).map((r)=> ({name:r.name, comment:r.comment, rating:r.rating}))

    return {
    id: book.id,
    title: book.title,
    author: book.author,
    price: book.price,
    description: book.description,
    averageRating: getAverage(book.reviews),
    reviewCount: book.reviews.length,
    recentReviews,
  };
}
export type AddReviewInput = z.infer<typeof AddReviewInputSchema>

export async function addReviewInput({bookId, ...review}: AddReviewInput ) {
    await addReview(bookId,review)
    after(() => revalidateTag(`book-${bookId}`, { expire: 0 }));
    return { ok: true, message: "Review added." };
}

export async function searchBooks(input: SearchBooksInput){
    const books = await getBooks();
    const q = input.query?.toLowerCase().trim();
    const author = input.author?.toLowerCase().trim();



    const results = books.map((b) => ({
        id: b.id,
        title: b.title,
        author: b.author,
        price: b.price,
        averageRating: getAverage(b.reviews),
        reviewCount: b.reviews.length,
    })).filter((b) => !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q))
    .filter((b) => !author || b.author.toLowerCase().includes(author))
    .filter((b) => input.maxPrice === undefined || input.maxPrice >= b.price)
    .filter((b) => input.minRating === undefined || (b.averageRating !== null && b.averageRating >= input.minRating))
    .slice(0, 10)

     if (results.length === 0) return { message: "No books matched these filters." };
  return { books: results };
}


