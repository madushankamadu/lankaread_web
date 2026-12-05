import { getBook, getBooks } from "@/lib/books"
import Image from "next/image";
import { notFound } from "next/navigation";
import ReviewsPage from "./ReviewsPage";
import { Suspense } from "react";
import Link from "next/link";
import ReviewForm from "./ReviewForm";
import { getAverage } from "@/lib/rating";
import { Metadata } from "next";


export async function generateStaticParams() {
  const books = await getBooks();
  return books.map((b) => ({ id: b.id }));
}
export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> },
): Promise<Metadata> {
  const { id } = await params;
  const book = await getBook(id);
  if (!book) return { title: "Book not found", robots: { index: false } };

  const description = `${book.title} by ${book.author}. ${book.description}`.slice(0, 155);
  return {
    title: `${book.title} by ${book.author}`,
    description,
    alternates: { canonical: `/books/${book.id}` },
    openGraph: {
      title: book.title,
      description,
      type: "book",
      images: [{ url: book.coverUrl, width: 400, height: 600, alt: `Cover of ${book.title}` }],
    },
  };
}
async function BookDetails({params}: {params:Promise<{id: string}>}) {
    const {id} = await params;
    const book = await getBook(id);
    if(!book) notFound();

    const average = getAverage(book.reviews)?.toFixed(1);

        const jsonLd = {
      "@context": "https://schema.org",
      "@type": "Book",
      name: book.title,
      author: { "@type": "Person", name: book.author },
      description: book.description,
      image: book.coverUrl,
      url: `https://lankaread-web.netlify.app/books/${book.id}`,
      offers: {
        "@type": "Offer",
        price: book.price,
        priceCurrency: "LKR",
        availability: "https://schema.org/InStock",
      },
      ...(book.reviews.length > 0 && {
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: average,
          reviewCount: book.reviews.length,
          bestRating: 5,
          worstRating: 1,
        },
      }),
    };

  return (
    
    <div className="min-h-screen bg-stone-50 text-stone-900">
            <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <main className="mx-auto max-w-5xl px-6 py-10">
        <Link href="/" className="text-sm font-medium text-stone-500 hover:text-stone-900">
          ← Back to all books
        </Link>

        {/* Book info */}
        <section className="mt-6 grid gap-10 md:grid-cols-[280px_1fr]">
          <div className="relative aspect-[2/3] overflow-hidden rounded-xl bg-stone-100 shadow-md">
            <Image src={book.coverUrl} alt={`Cover of ${book.title} by ${book.author}`} fill sizes="280px" loading="eager" className="object-cover" />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{book.title}</h1>
            <p className="mt-2 text-lg text-stone-600">{book.author}</p>

            <div className="mt-4 flex items-center gap-3">
              <span className="rounded-full bg-amber-50 px-3 py-1 text-sm font-medium text-amber-700">
                {average ? `★ ${average}` : "No Reviews Yet"}
              </span>
              <span className="text-sm text-stone-500">{book.reviews.length} reviews</span>
            </div>

            <p className="mt-6 text-2xl font-semibold">Rs. {book.price.toLocaleString()}</p>

            <p className="mt-6 leading-relaxed text-stone-700">
              {book.description}
            </p>
          </div>
        </section>
        <ReviewsPage reviews={book.reviews} />
        <ReviewForm bookId={book.id} />
      </main>
    </div>
  )
}
export default function BookPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-10 text-stone-500">Loading book…</p>}>
      <BookDetails params={params} /> 
    </Suspense>

  );
}
