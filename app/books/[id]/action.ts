"use server"
import {z} from "zod";
import { NewReviewSchema } from "@/lib/schema";
import { addReview } from "@/lib/books";
import { updateTag } from "next/cache";

export type ReviewFormState = {
    ok?: boolean;
    error?:{name?:string[], rating?: string[], comment?:string[]}

}

export async function addReviewAction(
    bookId: string,
    _prevState: ReviewFormState,
    formData : FormData
): Promise<ReviewFormState> {
    const result = NewReviewSchema.safeParse(Object.fromEntries(formData));
    if(!result.success){
        return {error: z.flattenError(result.error).fieldErrors };
    }
    await addReview(bookId, result.data)
    updateTag(`book-${bookId}`)
    return {ok:true};
}