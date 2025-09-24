"use client";

import { Product, useCartStore } from "@/stores/cart.store";
import { Check, Plus, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ProductCardsType {
  products: Product[];
}

const ProductCards = ({ products }: ProductCardsType) => {
  const { addToCart } = useCartStore();
  const [isAdded, setIsAdded] = useState<boolean>(false);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setIsAdded(true);
  };

  setTimeout(() => {
    setIsAdded(false);
  }, 3000);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "NGN",
    }).format(price);
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {isAdded && (
        <p className="fixed top-0 left-0 z-10 w-full bg-green-600 text-gray-100 py-3 text-center">
          Added to cart!
        </p>
      )}
      {products.map((product) => {
        const src = product.image;
        return (
          <div key={product.id} className="card overflow-hidden group">
            <Link href={`/products/${product.id}`}>
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <Image
                  loader={() => src}
                  src={src}
                  alt={product.title}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-300 p-4"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                />
              </div>
            </Link>

            <div className="p-4">
              <div className="mb-2">
                <span className="text-xs font-medium text-blue-900 uppercase">
                  {product.category}
                </span>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 h-12">
                {product.title}
              </h3>

              <div className="flex items-center mb-3">
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm text-gray-600">
                    {product.rating.rate}
                  </span>
                </div>
                <span className="mx-2 text-gray-300 w-1 h-1 rounded-full bg-amber-300"></span>
                <span className="text-sm text-gray-600">
                  {product.rating.count} reviews
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="lg:text-lg font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>

                <button
                  onClick={() => handleAddToCart(product)}
                  className={`flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm bg-green-100 text-green-700 cursor-pointer
                  `}
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductCards;
