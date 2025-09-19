import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag, Shield, Truck, Zap } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-16 md:py-24 lg:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Content Section */}
          <div className="flex flex-col space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tighter text-gray-900 sm:text-5xl md:text-6xl">
                Elevate Your Tech game with Conard
              </h1>
              <p className="max-w-[600px] text-gray-600 md:text-xl">
                Discover the latest in electronics, from cutting-edge gadgets to
                must-have accessories. Shop now and experience innovation at
                your fingertips.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="flex items-center space-x-2">
                <Truck className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium">Free Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium">Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium">Fast Delivery</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShoppingBag className="h-5 w-5 text-blue-600" />
                <span className="text-sm font-medium">Easy Returns</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-4 min-[400px]:flex-row pt-4">
              <Button size="lg" className="gap-2">
                Shop Now <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline">
                View Collection
              </Button>
            </div>
          </div>

          {/* Image Section */}
          <div className="relative">
            <div className="relative mx-auto aspect-square overflow-hidden rounded-xl bg-gray-200 shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1694315643343-b32de9a66d63?q=80&w=2832&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Fashion models showcasing clothing"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
