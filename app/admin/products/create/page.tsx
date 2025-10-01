"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { createProduct, FormState } from "@/app/actions/product-actions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Upload, X, AlertCircle, CheckCircle2 } from "lucide-react";

// Submit button component
function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
          Creating...
        </>
      ) : (
        "Create Product"
      )}
    </Button>
  );
}

// Reset button component
function ResetButton({ onReset }: { onReset: () => void }) {
  const { pending } = useFormStatus();

  return (
    <Button
      type="button"
      variant="outline"
      onClick={onReset}
      disabled={pending}
    >
      Reset
    </Button>
  );
}

export default function CreateProductPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, formAction] = useActionState(createProduct, {
    success: false,
    message: "",
    errors: {},
  });

  // Reset form on successful submission
  useEffect(() => {
    if (state.success && formRef.current) {
      formRef.current.reset();
      // You could also redirect here if needed
      // redirect('/admin/products')
    }
  }, [state.success]);

  const handleReset = () => {
    if (formRef.current) {
      formRef.current.reset();
    }
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Create Product</h1>
          <p className="text-muted-foreground">
            Add a new product to your store
          </p>
        </div>
        <div className="flex items-center gap-2">
          <ResetButton onReset={handleReset} />
          <SubmitButton />
        </div>
      </div>

      {/* Status Message */}
      {state.message && (
        <div
          className={`p-4 rounded-lg border ${
            state.success
              ? "border-green-200 bg-green-50 text-green-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          <div className="flex items-center gap-2">
            {state.success ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : (
              <AlertCircle className="h-5 w-5" />
            )}
            <p className="font-medium">{state.message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <form ref={formRef} action={formAction} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Product Information</CardTitle>
                <CardDescription>
                  Enter the basic details about your product
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Name Field */}
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="e.g., Wireless Bluetooth Headphones"
                    className={state.errors?.name ? "border-red-500" : ""}
                  />
                  {state.errors?.name && (
                    <div className="flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      <span>{state.errors.name[0]}</span>
                    </div>
                  )}
                </div>

                {/* Description Field */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    name="description"
                    placeholder="Describe your product features, benefits, and specifications..."
                    rows={4}
                    className={
                      state.errors?.description ? "border-red-500" : ""
                    }
                  />
                  {state.errors?.description && (
                    <div className="flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      <span>{state.errors.description[0]}</span>
                    </div>
                  )}
                </div>

                {/* Company Field */}
                <div className="space-y-2">
                  <Label htmlFor="company">Company *</Label>
                  <Input
                    id="company"
                    name="company"
                    placeholder="e.g., Apple, Samsung, Nike"
                    className={state.errors?.company ? "border-red-500" : ""}
                  />
                  {state.errors?.company && (
                    <div className="flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      <span>{state.errors.company[0]}</span>
                    </div>
                  )}
                </div>

                {/* Price Field */}
                <div className="space-y-2">
                  <Label htmlFor="price">Price *</Label>
                  <Input
                    id="price"
                    name="price"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    className={state.errors?.price ? "border-red-500" : ""}
                  />
                  {state.errors?.price && (
                    <div className="flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      <span>{state.errors.price[0]}</span>
                    </div>
                  )}
                </div>

                {/* Image Upload Field */}
                <div className="space-y-2">
                  <Label htmlFor="image">Product Image *</Label>
                  <Input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    className={state.errors?.image ? "border-red-500" : ""}
                  />
                  {state.errors?.image && (
                    <div className="flex items-center gap-1 text-sm text-red-500">
                      <AlertCircle className="h-4 w-4" />
                      <span>{state.errors.image[0]}</span>
                    </div>
                  )}
                  <p className="text-xs text-muted-foreground">
                    Upload a single product image (PNG, JPG, GIF up to 10MB)
                  </p>
                </div>

                {/* Featured Field */}
                <div className="flex items-center space-x-2">
                  <Switch id="featured" name="featured" />
                  <Label htmlFor="featured" className="cursor-pointer">
                    Feature this product
                  </Label>
                </div>
                {state.errors?.featured && (
                  <div className="flex items-center gap-1 text-sm text-red-500">
                    <AlertCircle className="h-4 w-4" />
                    <span>{state.errors.featured[0]}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </form>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Product Status</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="featured-preview"
                  className="text-sm font-medium cursor-pointer"
                >
                  Featured Product
                </Label>
                <Switch id="featured-preview" disabled />
              </div>
              <p className="text-xs text-muted-foreground">
                Featured products will be highlighted on the homepage
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Form Preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm font-medium">Form State:</p>
                <p className="text-sm text-muted-foreground">
                  {state.success
                    ? "Success"
                    : state.message
                    ? "Error"
                    : "Ready"}
                </p>
              </div>
              <div>
                <p className="text-sm font-medium">Validation Errors:</p>
                <p className="text-sm text-muted-foreground">
                  {state.errors ? Object.keys(state.errors).length : 0} field(s)
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
