"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Truck,
  Shield,
  Heart,
  Users,
  Award,
  Leaf,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

export default function AboutPage() {
  const features = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure Shopping",
      description:
        "Your security is our priority. All transactions are encrypted and secure.",
    },
    {
      icon: <Truck className="h-6 w-6" />,
      title: "Fast Delivery",
      description:
        "Free shipping on orders over $50. Delivery within 2-3 business days.",
    },
    {
      icon: <Leaf className="h-6 w-6" />,
      title: "Eco-Friendly",
      description:
        "We're committed to sustainable practices and eco-friendly packaging.",
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Customer Love",
      description: "98% customer satisfaction rate with 24/7 support.",
    },
  ];

  const stats = [
    { number: "50K+", label: "Happy Customers" },
    { number: "100+", label: "Brand Partners" },
    { number: "5★", label: "Average Rating" },
    { number: "24/7", label: "Support" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="text-center">
            <Badge variant="secondary" className="mb-4">
              Since 2020
            </Badge>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              About Our Store
            </h1>
            <p className="mt-6 text-xl text-muted-foreground max-w-3xl mx-auto">
              We're passionate about bringing you the best products with
              exceptional service, sustainable practices, and a commitment to
              quality.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Our Story</h2>
              <div className="mt-6 space-y-4 text-muted-foreground">
                <p>
                  Founded in 2020, we started as a small team with a big vision:
                  to create an ecommerce experience that puts people and planet
                  first. What began as a passion project has grown into a
                  trusted destination for thousands of customers worldwide.
                </p>
                <p>
                  We believe that shopping should be more than just a
                  transaction. It should be an experience that delights,
                  inspires, and makes a positive impact.
                </p>
                <p>
                  Every product in our store is carefully curated to meet our
                  high standards for quality, sustainability, and value.
                </p>
              </div>
              <div className="mt-8 flex gap-4">
                <Button size="lg">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg">
                  Contact Us
                </Button>
              </div>
            </div>
            <div className="relative">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                    <ShoppingBag className="h-24 w-24 text-primary" />
                  </div>
                </CardContent>
              </Card>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-secondary rounded-full opacity-20"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary rounded-full opacity-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Why Choose Us</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We're committed to excellence in every aspect of your shopping
              experience
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    {feature.icon}
                  </div>
                  <h3 className="font-semibold text-lg mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-muted/30 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight">Our Values</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Quality First</h3>
                <p className="text-muted-foreground">
                  We never compromise on quality. Every product is thoroughly
                  vetted to ensure it meets our high standards.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">
                  Community Focused
                </h3>
                <p className="text-muted-foreground">
                  We believe in building relationships, not just making sales.
                  Our community is at the heart of everything we do.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6 text-center">
                <Leaf className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-semibold text-lg mb-2">Sustainability</h3>
                <p className="text-muted-foreground">
                  We're committed to reducing our environmental impact through
                  sustainable practices and eco-friendly choices.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold tracking-tight">
            Ready to Experience the Difference?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join thousands of satisfied customers who trust us for their
            shopping needs
          </p>
          <div className="mt-8 flex gap-4 justify-center">
            <Button size="lg" className="px-8">
              Start Shopping
            </Button>
            <Button variant="outline" size="lg">
              Learn More
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
