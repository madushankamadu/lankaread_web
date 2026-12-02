import {type Review } from '@/lib/schema'

function ReviewsPage({ reviews }: { reviews: Review[] }) {
  return (
    <section className="mt-14">
            <h2 className="text-xl font-semibold">Reviews</h2>
        {reviews.length === 0 ?(
            <div className="mt-6 rounded-xl border border-dashed border-stone-300 bg-white px-6 py-10 text-center">
            <p className="font-medium">No reviews yet</p>
            <p className="mt-1 text-sm text-stone-500">Be the first to share your thoughts.</p>
          </div>
        ):(
          <ul className="mt-6 space-y-4">
            
        {[...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map((review) => (
            <li key={review.id} className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="font-medium">{review.name}</p>
                <span className="text-sm text-amber-600">{"★".repeat(review.rating)}</span>
              </div>
              <p className="mt-2 text-stone-700">{review.comment}</p>
              <p className="mt-3 text-xs text-stone-400">{new Date(review.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</p>
            </li>
            ))}
          </ul>
        )}
          
    </section>
  )
}
export default ReviewsPage