// components/review/review-section.tsx
// import { getProductReviews } from '@/actions/review-actions';
import { LeaveReview } from "./review-input";
import { ReviewDisplay } from "./review-display";
import { Review } from "@prisma/client";
import {
  findExistingReview,
  getProductReviews,
} from "@/actions/review.actions";
import { currentUser } from "@clerk/nextjs/server";

interface ReviewSectionProps {
  productId: number;
  productName: string;
}

export async function ReviewSection({
  productId,
  productName,
}: ReviewSectionProps) {
  const { data: reviews } = await getProductReviews(productId);
  const user = await currentUser();
  const isSubmitted = await findExistingReview(user?.id!, productId);

  //   const reviews: Review[] = reviewsResult.reviews || [];

  const averageRating =
    reviews?.length! > 0
      ? reviews?.reduce((acc, review) => acc + review.rating, 0)! /
        reviews!.length
      : 0;
  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        {!isSubmitted?.reviewSubmmited && user?.id && (
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              Customer Reviews
            </h2>
            <LeaveReview productId={productId} productName={productName} />
          </div>
        )}

        <ReviewDisplay
          reviews={reviews!.map((review) => ({
            ...review!,
            date: new Date(review.createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            }),
          }))}
          averageRating={averageRating}
          totalReviews={reviews?.length!}
        />
      </div>
    </section>
  );
}
