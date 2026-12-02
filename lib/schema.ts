import {z} from "zod";


export const ReviewSchema = z.object({
    id: z.string().min(1,{message: "ID is required"}),
    name: z.string().min(1, {message: "Reviewer name is required"}).max(50, {message: "Reviewer name must be at most 50 characters long"}),
    rating: z.int().min(1, {message: "Rating must be at least 1"}).max(5, {message: "Rating must be at most 5"}),
    comment: z.string().min(3, {message: "Comment must be at least 3 characters long"}).max(500, {message: "Comment must be at most 500 characters long"}),
    createdAt: z.iso.datetime({message: "Created At must be a valid ISO date string"})
})

export const    BookSchema = z.object({
    id: z.string().min(1, {message: "ID is required"}),
    title: z.string().min(1, {message: "Title is required"}), 
    author: z.string().min(1, {message: "Author is required"}), 
    price: z.number().positive({message: "Price must be a positive number"}),
    coverUrl: z.string().url({message: "Cover URL must be a valid URL"}),
    description: z.string().min(10, {message: "Description must be at least 10 characters long"}),
    reviews: z.array(ReviewSchema)
})

export const NewReviewSchema = ReviewSchema
  .pick({ name: true, comment: true })
  .extend({ rating: z.coerce.number().int().min(1).max(5) });

export type NewReview = z.infer<typeof NewReviewSchema>;

export const BooklistSchema = z.array(BookSchema);
export const ReviewListSchema = z.array(ReviewSchema);

export type Book = z.infer<typeof BookSchema>;
export type Review = z.infer<typeof ReviewSchema>;