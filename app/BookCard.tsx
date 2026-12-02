import {type Book } from "@/lib/schema"
import Image from "next/image";
import Link from "next/link";
import { getAverage } from "@/lib/rating";

type BookCardProps = Pick<Book, "id" | "title" | "author" | "price" | "coverUrl" | "reviews">

export function BookCard({book}: {book:BookCardProps}){
const average = getAverage(book.reviews)?.toFixed(1);
    

  return ( 
          <Link
            href={`/books/${book.id}`}
            className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="relative aspect-[2/3] overflow-hidden bg-stone-100">
              <Image
                src={book.coverUrl}
                alt={book.title}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h3 className="line-clamp-2 font-semibold leading-snug">{book.title}</h3>
              <p className="mt-1 text-sm text-stone-500">{book.author}</p>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="font-semibold">Rs. {book.price.toLocaleString()}</span>
                <span className="flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-sm font-medium text-amber-700">
                 {average ? `★ ${average}` : "No reviews yet"}
                </span>
              </div>
            </div>
          </Link>
          
  )
}

export default BookCard