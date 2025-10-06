// app/cart/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { fetchOrCreateCart, updateCart } from "@/actions/cart.actions";
import Link from "next/link";
import Image from "next/image";

export default async function CartPage() {
  const { isAuthenticated, userId } = await auth();

  if (!isAuthenticated) {
    redirect("/");
  }
  const prevCart = await fetchOrCreateCart(userId);
  const cart = await updateCart(prevCart);
  console.log(cart.cartTotal);
  if (cart.numItemsInCart === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <ShoppingBag className="mx-auto h-24 w-24 text-gray-400 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h1>
          <p className="text-gray-600 mb-6">Add some items to get started!</p>
          <Button asChild>
            <Link href="/products">Continue Shopping</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Cart Items ({cart.cartItems.length})</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              {cart.cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-6 border-b last:border-b-0"
                >
                  {/* Product Image */}
                  <div className="flex-shrink-0">
                    <Image
                      src={item.product.image || "/placeholder-image.jpg"}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                      width={80}
                      height={80}
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-grow">
                    <h3 className="font-semibold text-lg">
                      {item.product.name}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {item.product.description}
                    </p>
                    <p className="text-lg font-bold text-green-600 mt-1">
                      ${Number(item.product.price).toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <form action="/cart" className="flex items-center gap-2">
                    <input type="hidden" name="itemId" value={item.id} />

                    <Button
                      variant="outline"
                      size="icon"
                      type="submit"
                      name="action"
                      value="update"
                      disabled={item.amount <= 1}
                    >
                      <Minus className="h-4 w-4" />
                      <input
                        type="hidden"
                        name="quantity"
                        value={item.amount - 1}
                      />
                    </Button>

                    <span className="w-16 text-center py-2 border rounded-md">
                      {item.amount}
                    </span>

                    <Button
                      variant="outline"
                      size="icon"
                      type="submit"
                      name="action"
                      value="update"
                    >
                      <Plus className="h-4 w-4" />
                      <input
                        type="hidden"
                        name="quantity"
                        value={item.amount + 1}
                      />
                    </Button>
                  </form>

                  {/* Remove Button */}
                  <form action="/cart">
                    <input type="hidden" name="itemId" value={item.id} />
                    <Button
                      variant="ghost"
                      size="icon"
                      type="submit"
                      name="action"
                      value="remove"
                    >
                      <Trash2 className="h-4 w-4 text-red-500" />
                    </Button>
                  </form>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${cart.cartTotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>${cart.shipping.toFixed(2)}`</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>
                <span>${cart.tax.toFixed(2)}</span>
              </div>

              <div className="border-t pt-4">
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>${cart.orderTotal.toFixed(2)}</span>
                </div>
              </div>

              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>

              <Button variant="outline" className="w-full" asChild>
                <Link href="/products">Continue Shopping</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
