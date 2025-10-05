// components/review/leave-review.tsx
"use client";

import { useActionState, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "../ui/input";
import { useUser } from "@clerk/nextjs";
import { createReview } from "@/actions/review.actions";
import { toast } from "sonner";

interface LeaveReviewProps {
  productId: number;
  productName: string;
}

interface FormState {
  success?: boolean;
  error?: string;
  message?: string;
}

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      disabled={pending}
      className="bg-blue-600 hover:bg-blue-700"
    >
      {pending ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
          Submitting...
        </>
      ) : (
        "Submit Review"
      )}
    </Button>
  );
}

export function LeaveReview({ productId, productName }: LeaveReviewProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const { user } = useUser();

  const submitReviewWithId = async (
    prevState: { message: string },
    formData: FormData
  ) => {
    const reviewData = {
      rating: rating,
      comment: formData.get("comment") as string,
      productId: formData.get("productId") as string,
      authorName: formData.get("authorName") as string,
      authorImageUrl: formData.get("authorImageUrl") as string,
    };

    const result = await createReview(prevState, { ...reviewData, productId });

    if (result?.message) {
      setRating(0);
      setIsOpen(false);
      toast.success(result.message);
    }

    return result;
  };

  const [formState, formAction] = useActionState(submitReviewWithId, {
    message: "",
  });

  const handleOpenChange = (open: boolean) => {
    setIsOpen(open);
    if (!open) {
      // Reset form when dialog closes
      setRating(0);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="bg-blue-600 text-white hover:bg-blue-700"
        >
          Write a Review
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Write a Review</DialogTitle>
          <DialogDescription>
            Share your experience with {productName}
          </DialogDescription>
        </DialogHeader>

        <form action={formAction} className="space-y-6">
          {/* Rating Section */}
          <div className="space-y-4">
            <Label htmlFor="rating">Overall Rating *</Label>
            <div className="flex space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  className={`text-2xl focus:outline-none transition-colors ${
                    star <= (hoverRating || rating)
                      ? "text-yellow-400 scale-110"
                      : "text-gray-300 hover:text-yellow-200"
                  }`}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                >
                  ★
                </button>
              ))}
            </div>
            <div className="text-sm text-gray-500">
              {rating === 0 ? "Select a rating" : `${rating} out of 5 stars`}
            </div>
          </div>

          {/* Review Comment */}
          <div className="space-y-2">
            <Label htmlFor="comment">Your Review *</Label>
            <Textarea
              id="comment"
              name="comment"
              placeholder="Share details of your experience with this product..."
              rows={5}
              required
              maxLength={1000}
            />
            <div className="text-sm text-gray-500 text-right">
              Max 1000 characters
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Input
                type="hidden"
                name="productId"
                placeholder="How you want to be shown"
                value={productId}
              />
            </div>
            <div className="space-y-2">
              <Input
                name="authorName"
                type="hidden"
                value={user?.firstName || "user"}
              />
            </div>
            <div className="space-y-2">
              <Input
                name="authorImageUrl"
                type="hidden"
                value={user?.imageUrl}
              />
            </div>
          </div>

          {/* Error Message */}
          {/* {formState.error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{formState.error}</p>
            </div>
          )} */}

          {/* Success Message */}
          {/* {formState.success && (
            <div className="p-3 bg-green-50 border border-green-200 rounded-md">
              <p className="text-sm text-green-600">{formState.message}</p>
            </div>
          )} */}

          {/* Submit Button */}
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <SubmitButton />
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
