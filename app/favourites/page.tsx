import { Heart, ShoppingCart, Star, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getUserFavourites } from "@/actions/favourite.actions";
import FavoriteProductCard from "@/components/favourite-card";

export default async function FavoritesPage() {
  const { data: favorites } = await getUserFavourites();

  if (favorites)
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
              <p className="text-gray-600 mt-2">
                {favorites.length} {favorites.length === 1 ? "item" : "items"}{" "}
                saved
              </p>
            </div>
          </div>

          {/* Favorites Grid */}
          {favorites.length === 0 ? (
            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Heart className="w-12 h-12 text-gray-400" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                No favorites yet
              </h2>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                Start exploring our products and add your favorites here for
                easy access later.
              </p>
              <Button asChild>
                <a href="/products">Start Shopping</a>
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {favorites.map((product) => (
                <FavoriteProductCard
                  key={product.id}
                  product={product.product}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    );
}
