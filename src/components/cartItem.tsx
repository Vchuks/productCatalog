"use client";

import Image from "next/image";
import { Minus, Plus, Trash2, Star } from "lucide-react";
import { CartItemType, useCartStore } from "@/stores/cart.store";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
  const { removeFromCart, updateQuantity } = useCartStore();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "NGN",
    }).format(price);
  };

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity < 1) {
      removeFromCart(item.id);
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };
  const src = item.image;
  return (
    <div className="p-6">
      <div className="flex items-start space-x-4">
        <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
          <Image
            loader={() => src}
            src={src}
            alt={item.title}
            fill
            className="object-contain"
            sizes="80px"
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 pr-4">
              <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                {item.title}
              </h3>
              <p className="text-xs text-gray-500 mb-2 capitalize">
                {item.category}
              </p>
              <div className="flex items-center mb-2">
                <div className="flex items-center">
                  <Star className="h-3 w-3 text-yellow-400 fill-current" />
                  <span className="ml-1 text-xs text-gray-500">
                    {item.rating.rate}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-right">
              <p className="lg:text-lg font-semibold text-gray-900">
                {formatPrice(item.price * item.quantity)}
              </p>
              <p className="text-sm text-gray-500">
                {formatPrice(item.price)} each
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => handleQuantityChange(item.quantity - 1)}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4 text-gray-600" />
                </button>
                <span className="px-3 py-2 text-sm font-medium text-gray-900 min-w-[3rem] text-center">
                  {item.quantity}
                </span>
                <button
                  onClick={() => handleQuantityChange(item.quantity + 1)}
                  className="p-2 hover:bg-gray-100 transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4 text-gray-600" />
                </button>
              </div>
            </div>

            <button
              onClick={() => removeFromCart(item.id)}
              className="flex items-center text-red-600 hover:text-red-700 text-sm font-medium transition-colors"
            >
              <Trash2 className="h-4 w-4 mr-1" />
              Remove
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
