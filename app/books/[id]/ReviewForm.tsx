"use client";

import { useActionState } from "react";
import { addReviewAction, ReviewFormState } from "./action";

export default function ReviewForm({bookId}: {bookId:string}) {
  const [state, formAction, pending] = useActionState<ReviewFormState, FormData>(
      addReviewAction.bind(null, bookId),
    {}
  )
  return (
    <section className="mt-14">
      <h2 className="text-xl font-semibold">Write a review</h2>

      <form action={formAction} className="mt-6 space-y-5 rounded-xl border border-stone-200 bg-white p-6 shadow-sm">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-stone-700">
            Your name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
          />
          {state.error?.name && <p className="mt-1 text-sm text-red-600">{state.error.name[0]}</p>}
        </div>

        {/* Rating */}
        <div>
          <label htmlFor="rating" className="block text-sm font-medium text-stone-700">
            Rating
          </label>
          <select
            id="rating"
            name="rating"
            defaultValue="5"
            className="mt-1 w-40 rounded-lg border border-stone-300 bg-white px-3 py-2 text-amber-600 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
          >
            <option value="5">★★★★★</option>
            <option value="4">★★★★</option>
            <option value="3">★★★</option>
            <option value="2">★★</option>
            <option value="1">★</option>
          </select>
          {state.error?.rating && <p className="mt-1 text-sm text-red-600">{state.error.rating[0]}</p>}

        </div>

        {/* Comment */}
        <div>
          <label htmlFor="comment" className="block text-sm font-medium text-stone-700">
            Comment
          </label>
          <textarea
            id="comment"
            name="comment"
            rows={4}
            required
            className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 text-stone-900 outline-none focus:border-amber-500 focus:ring-2 focus:ring-amber-200"
          />
          {state.error?.comment && <p className="mt-1 text-sm text-red-600">{state.error.comment[0]}</p>}
        </div>

        {/* Submit + status */}
        <div className="flex items-center gap-4">
          <button
            type="submit" disabled={pending}
            className="rounded-lg bg-stone-900 px-5 py-2 text-sm font-medium text-white hover:bg-stone-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {pending ? "Submitting…" : "Submit review"}
          </button>
          {state.ok && <p className="text-sm text-green-700">Thanks! Your review was added.</p>}
        </div>
      </form>
    </section>
  );
}
