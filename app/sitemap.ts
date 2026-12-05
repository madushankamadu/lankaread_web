import { getBooks } from "@/lib/books";
import type{ MetadataRoute } from "next";

const SITE_URL = 'https://lankaread-web.netlify.app';

export default async function sitemaps(): Promise<MetadataRoute.Sitemap> {
    const books = await getBooks();

    const bookPages = books.map((book) => {
      
            const newestReview = book.reviews.map((r)=> r.createdAt).sort().at(-1)
            return {
                url: `${SITE_URL}/books/${book.id}`,
                ...(newestReview ? {lastModified: newestReview} : {})
            }
    })

    return [
        {url:`${SITE_URL}/`},
        {url: `${SITE_URL}/about`},
        ...bookPages
    ];
}