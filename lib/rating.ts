import type{ Review } from "./schema";

export function getAverage(reviews: Review[]): number | null {
    if(reviews.length === 0) return null;
    const sum = reviews.reduce((sum, r) => sum + r.rating, 0)
    return Math.round((sum/reviews.length)*10)/10;
}